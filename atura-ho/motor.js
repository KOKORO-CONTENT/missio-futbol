// Motor comú dels jocs "de moviment" (Atura-ho!, Cop de cap): càmera, seguiment (mà o cara), gravació, mode
// render amb alfa i peces de dibuix. Tot el joc es pinta en un <canvas> de 1920×1080 a partir del temps i dels
// esdeveniments gravats: així l'exportació reprodueix la partida exactament.
(function () {
  const W = 1920, H = 1080;
  const VERD = "#25e24b", FOSC = "#0f7a27", PLACA = "#0a0b08", BLANC = "#f1f1f1", VERMELL = "#ff2d3f", OR = "#f2c14e";
  const q = new URLSearchParams(location.search);
  const RENDER = q.has("render"), MIRROR = RENDER && q.has("mirall");
  const $ = id => document.getElementById(id);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, p) => a + (b - a) * p;
  const backOut = p => { p = clamp(p, 0, 1) - 1; return 1 + p * p * (2.7 * p + 1.7); };
  // posició horitzontal d'una cosa lligada al cos (amb --mirall canvia de costat; els textos fixos no)
  const X = x => MIRROR ? W - x : x;

  const IMG = {};
  const img = src => IMG[src] || (IMG[src] = Object.assign(new Image(), { src }));

  // --- Dibuix ----------------------------------------------------------------------------------
  const font = size => "italic 900 " + size + "px Kanit, 'Arial Black', sans-serif";
  function text(c, s, x, y, size, color, o) {
    o = o || {};
    c.save();
    c.font = font(size); c.textAlign = o.align || "center"; c.textBaseline = "middle";
    if (o.stroke) { c.lineJoin = "round"; c.lineWidth = o.stroke; c.strokeStyle = "#000"; c.strokeText(s.toUpperCase(), x, y); }
    c.fillStyle = color || BLANC; c.fillText(s.toUpperCase(), x, y);
    c.restore();
  }
  // placa inclinada centrada a (x, y); torna l'amplada
  function plate(c, s, x, y, size, o) {
    o = o || {};
    c.save();
    c.font = font(size);
    let w = o.w || c.measureText(s.toUpperCase()).width + size * 1.1;
    const max = o.max || 1700, k = w > max ? max / w : 1, h = o.h || size * 1.55;
    c.translate(x, y); c.scale((o.s || 1) * k, o.s || 1);
    c.transform(1, 0, -0.14, 1, 0, 0);
    c.fillStyle = o.shadow || FOSC; c.fillRect(-w / 2 + 7, -h / 2 + 7, w, h);
    c.fillStyle = o.bg || PLACA; c.fillRect(-w / 2, -h / 2, w, h);
    c.lineWidth = 4; c.strokeStyle = o.border || VERD; c.strokeRect(-w / 2, -h / 2, w, h);
    c.restore();
    text(c, s, x, y + size * 0.03 * (o.s || 1), size * (o.s || 1) * k, o.color || BLANC);
    return w * k;
  }
  // rètol gran que apareix de cop ("PARADA!") i marxa; age en ms
  function shout(c, s, x, y, size, color, age, life) {
    life = life || 800;
    if (age < 0 || age > life) return;
    c.save();
    c.globalAlpha = clamp((life - age) / 200, 0, 1);
    c.translate(x, y - age * 0.04); c.rotate(-0.1);
    const k = backOut(age / 220); c.scale(k, k);
    text(c, s, 0, 0, size, color, { stroke: size * 0.22 });
    c.restore();
  }
  // pilota amb una cara a dins i el nom a sota
  function ball(c, x, y, r, rot, face, name, ring) {
    c.save();
    c.translate(x, y);
    c.shadowColor = "rgba(0,0,0,.55)"; c.shadowBlur = r * 0.3; c.shadowOffsetY = r * 0.1;
    c.fillStyle = "#f4f4f4"; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
    c.shadowColor = "transparent";
    c.save();
    c.beginPath(); c.arc(0, 0, r, 0, 7); c.clip();
    c.rotate(rot);
    c.fillStyle = "#101210";
    for (let i = 0; i < 5; i++) {
      const a = i * Math.PI * 2 / 5;
      c.beginPath();
      for (let k = 0; k < 5; k++) { const b = a + k * Math.PI * 2 / 5, px = Math.cos(a) * r * 0.97 + Math.cos(b) * r * 0.24, py = Math.sin(a) * r * 0.97 + Math.sin(b) * r * 0.24; k ? c.lineTo(px, py) : c.moveTo(px, py); }
      c.fill();
    }
    c.restore();
    // cara
    const ri = r * 0.78;
    c.save();
    c.beginPath(); c.arc(0, 0, ri, 0, 7); c.clip();
    const g = c.createRadialGradient(0, -ri * 0.3, ri * 0.1, 0, 0, ri * 1.2);
    g.addColorStop(0, "#1d6b31"); g.addColorStop(1, "#070907");
    c.fillStyle = g; c.fillRect(-ri, -ri, ri * 2, ri * 2);
    if (face && face.complete && face.naturalWidth) {
      const k = Math.max(ri * 2.1 / face.naturalWidth, ri * 2.0 / face.naturalHeight);
      const w = face.naturalWidth * k, h = face.naturalHeight * k;
      c.drawImage(face, -w / 2, ri - h + ri * 0.04, w, h);
    }
    c.restore();
    c.lineWidth = r * 0.07; c.strokeStyle = ring || VERD; c.beginPath(); c.arc(0, 0, ri, 0, 7); c.stroke();
    c.lineWidth = 3; c.strokeStyle = "#000"; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke();
    c.restore();
    if (name) plate(c, name, x, y + r * 1.02, Math.max(14, r * 0.3), { max: r * 2.7 });
  }

  // --- Escenari, gravació i càmera -------------------------------------------------------------
  const frame = { l: 0, t: 0, w: W, h: H };
  function fit() {
    frame.w = Math.min(innerWidth, innerHeight * W / H); frame.h = frame.w * H / W;
    frame.l = (innerWidth - frame.w) / 2; frame.t = (innerHeight - frame.h) / 2;
    const st = document.documentElement.style;
    st.setProperty("--fl", frame.l + "px"); st.setProperty("--ft", frame.t + "px");
    st.setProperty("--fw", frame.w + "px"); st.setProperty("--fh", frame.h + "px");
    $("stage").style.setProperty("--k", frame.w / W);
  }

  function run(game) {
    const cv = $("cv"), c = cv.getContext("2d");
    let log = null, t0 = 0, model = null, stream = null, facing = "environment", mirrored = false, lastPose = -1e9, mouse = null, ac = null, lastVideo = -1, lastTrack = [];
    const KEY = game.key;
    addEventListener("resize", fit); fit();

    const now = () => performance.now() - t0;
    function stamp() { log.viewport = { w: W, h: H }; log.duration = Math.round(now()); return log; }
    // Un esdeveniment: s'aplica al joc i es desa. És l'única manera de canviar l'estat.
    function emit(e, data) {
      const ev = Object.assign({ t: Math.round(now()), e }, data);
      log.events.push(ev);
      game.apply(ev);
      if (e !== "pose") try { localStorage.setItem(KEY + "-last", JSON.stringify(stamp())); } catch (err) {}
    }
    function download(l) {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([JSON.stringify(l)], { type: "application/json" }));
      a.download = KEY + "-" + l.started.slice(0, 19).replace(/[:T]/g, "-") + ".json";
      document.body.appendChild(a); a.click(); a.remove();
    }
    function beep(freq, dur, type, vol) {
      if (RENDER) return;
      try {
        ac = ac || new AudioContext();
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = type || "square"; o.frequency.value = freq; g.gain.value = vol || 0.12;
        g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
        o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + dur);
      } catch (e) {}
    }
    const paint = t => { c.clearRect(0, 0, W, H); game.draw(c, t); };

    // punt normalitzat del vídeo -> coordenades de l'escenari (tal com es veu a la pantalla)
    function toStage(pt) {
      const v = $("cam"), k = Math.min(W / v.videoWidth, H / v.videoHeight);
      const x = pt.x * v.videoWidth * k + (W - v.videoWidth * k) / 2, y = pt.y * v.videoHeight * k + (H - v.videoHeight * k) / 2;
      return { x: mirrored ? W - x : x, y };
    }
    function loop() {
      const t = now(), v = $("cam");
      if (model && v.readyState >= 2 && v.currentTime !== lastVideo) {
        lastVideo = v.currentTime;
        try {
          const res = model.detectForVideo(v, performance.now());
          const lms = (game.model === "hand" ? res.landmarks : res.faceLandmarks) || [];
          lastTrack = lms.map(lm => game.read(i => toStage(lm[i])));
        } catch (e) {}
      }
      const track = mouse ? [game.mouse(mouse)] : lastTrack;
      if (t - lastPose >= 33) { lastPose = t; emit("pose", { p: track.map(a => a.map(n => Math.round(n * 100) / 100)) }); }
      game.update(t, track, emit, beep);
      paint(t);
      requestAnimationFrame(loop);
    }

    async function startCamera() {
      if (stream) stream.getTracks().forEach(t => t.stop());
      const dev = $("camSel").value;
      stream = await navigator.mediaDevices.getUserMedia({ video: Object.assign(dev ? { deviceId: { exact: dev } } : { facingMode: facing }, { width: { ideal: 1920 }, height: { ideal: 1080 } }), audio: false });
      const v = $("cam");
      mirrored = facing === "user";
      v.classList.toggle("mirror", mirrored);
      v.srcObject = stream;
      try { localStorage.setItem(KEY + "-cam", dev); } catch (e) {}
      await v.play();
    }
    async function loadModel() {
      const V = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14";
      const T = await import(V + "/vision_bundle.mjs");
      const files = await T.FilesetResolver.forVisionTasks(V + "/wasm");
      const M = "https://storage.googleapis.com/mediapipe-models/";
      if (game.model === "hand") model = await T.HandLandmarker.createFromOptions(files, { baseOptions: { modelAssetPath: M + "hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task", delegate: "GPU" }, runningMode: "VIDEO", numHands: 4 });
      else model = await T.FaceLandmarker.createFromOptions(files, { baseOptions: { modelAssetPath: M + "face_landmarker/face_landmarker/float16/1/face_landmarker.task", delegate: "GPU" }, runningMode: "VIDEO", numFaces: 1 });
    }
    function note(s) { $("hintTxt").textContent = s; $("hint").hidden = !s; }
    function start() {
      try { document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(() => {}); } catch (e) {}
      try { navigator.wakeLock && navigator.wakeLock.request("screen").catch(() => {}); } catch (e) {}
      $("intro").hidden = true; $("hud").hidden = false;
      fit();
      log = { v: 1, game: KEY, started: new Date().toISOString(), events: [] };
      t0 = performance.now();
      beep(1000, 0.25, "sine", 0.6);   // pit de sincronia
      emit("reset", { plan: game.plan() });
      requestAnimationFrame(loop);
      (async () => {
        try { if (!navigator.mediaDevices) throw 0; await startCamera(); }
        catch (e) { return note("No s'ha pogut obrir la càmera (pots provar amb el ratolí)"); }
        try { await loadModel(); }
        catch (e) { note("No s'ha pogut carregar el seguiment (pots provar amb el ratolí)"); }
      })();
    }

    if (RENDER) {
      document.documentElement.classList.add("render");
      let ev = [], ei = 0;
      window.renderInit = async session => {
        ev = session.events.slice().sort((a, b) => a.t - b.t); ei = 0;
        $("intro").hidden = true; $("hud").hidden = false;
        fit();
        await document.fonts.load(font(40), "ÀÇÉÍÒÓÚ");
        await document.fonts.ready;
        game.preload();
        await Promise.all(Object.values(IMG).map(i => i.decode().catch(() => {})));
        return ev.length ? ev[ev.length - 1].t + 4000 : 0;
      };
      window.renderFrame = async t => {
        while (ei < ev.length && ev[ei].t <= t) game.apply(ev[ei++]);
        paint(t);
        return true;
      };
      return;
    }

    game.preload();
    document.fonts.load(font(40), "ÀÇÉÍÒÓÚ").catch(() => {});
    const pickCam = f => { facing = f; $("camFront").setAttribute("aria-pressed", f === "user"); $("camBack").setAttribute("aria-pressed", f !== "user"); };
    $("camFront").onclick = () => pickCam("user");
    $("camBack").onclick = () => pickCam("environment");
    $("startBtn").onclick = e => { e.currentTarget.blur(); start(); };
    (async () => {
      try {
        const devs = (await navigator.mediaDevices.enumerateDevices()).filter(x => x.kind === "videoinput");
        if (devs.length < 2) return;
        let saved = ""; try { saved = localStorage.getItem(KEY + "-cam") || ""; } catch (e) {}
        $("camSel").innerHTML = '<option value="">Per defecte</option>' + devs.map((x, k) => '<option value="' + x.deviceId + '"' + (x.deviceId === saved ? " selected" : "") + '>' + (x.label || "Càmera " + (k + 1)).replace(/</g, "&lt;") + "</option>").join("");
        $("camSel").hidden = $("camLbl").hidden = false;
      } catch (e) {}
    })();
    const btn = (id, fn) => $(id).onclick = e => { e.stopPropagation(); e.currentTarget.blur(); fn(); };
    btn("nextBtn", () => game.next(emit));
    btn("againBtn", () => game.again(emit));
    btn("resetBtn", () => emit("reset", { plan: game.plan() }));
    btn("saveBtn", () => log && download(stamp()));
    // Sense càmera (assajos): el ratolí fa de mà o de cap.
    const at = e => ({ x: (e.clientX - frame.l) / frame.w * W, y: (e.clientY - frame.t) / frame.h * H });
    cv.addEventListener("pointermove", e => { mouse = at(e); });
    cv.addEventListener("pointerleave", () => { mouse = null; });
    addEventListener("keydown", e => {
      if (!log) return;
      if (e.key === " " || e.key === "Enter" || e.key === "ArrowRight") { e.preventDefault(); game.next(emit); }
      if (e.key === "Backspace") { e.preventDefault(); game.again(emit); }
      if (e.key === "r") emit("reset", { plan: game.plan() });
      if (e.key === "s") download(stamp());
    });
    try {
      const last = localStorage.getItem(KEY + "-last");
      if (last) { $("lastBtn").hidden = false; $("lastBtn").onclick = () => download(JSON.parse(last)); }
    } catch (err) {}
  }

  window.Motor = { W, H, VERD, FOSC, PLACA, BLANC, VERMELL, OR, RENDER, MIRROR, X, clamp, lerp, backOut, img, text, plate, shout, ball, run };
})();
