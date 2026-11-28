/* Chem 17 Exam 3 — draw with Apple Pencil, get graded by Claude.
   Everything runs in the browser. Your API key stays in localStorage. */

(() => {
  // ────────────────────────────────────────── state
  const LS = {
    key: "c17.apiKey", model: "c17.model", penOnly: "c17.penOnly",
    lectures: "c17.lectures", results: "c17.results", qIndex: "c17.qIndex", order: "c17.order"
  };
  const $ = (s) => document.querySelector(s);
  const store = {
    get: (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };

  const BASE = window.QUESTIONS || [];
  let custom = store.get("c17.custom", []);          // questions generated on this device
  let ALL = BASE.concat(custom);
  const LECTURES = [...new Set(BASE.map(q => q.lecture))].sort((a, b) => a - b);
  const LECTURE_NAMES = {
    23: "Alkene addition I", 24: "Alkene addition II / epoxides", 25: "EAS I",
    26: "EAS II (directing)", 27: "Enols, enolates, LDA", 28: "Alkylation",
    29: "Aldol", 30: "Michael", 31: "Claisen"
  };

  let enabledLectures = new Set(store.get(LS.lectures, LECTURES));
  let order = [];           // array of question ids in current order
  let idx = 0;
  let results = store.get(LS.results, {});   // id -> [{score, verdict, ts}]
  let conversation = [];    // text turns for follow-up chat (current attempt)
  let attemptImages = [];   // base64 PNGs of the current attempt (re-sent with follow-ups)

  // ────────────────────────────────────────── question navigation
  function buildOrder(shuffle = false) {
    let qs = ALL.filter(q => enabledLectures.has(q.lecture));
    if (!qs.length) qs = ALL.slice();
    order = qs.map(q => q.id);
    if (shuffle) {
      for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    }
    store.set(LS.order, order);
    idx = Math.min(idx, order.length - 1);
  }
  const current = () => ALL.find(q => q.id === order[idx]);

  // ── reaction scheme rendering (SMILES → SVG via smiles-drawer)
  const drawer = window.SmiDrawer ? new SmiDrawer({ width: 300, height: 190, bondThickness: 1.1, bondLength: 17, fontSizeLarge: 7, fontSizeSmall: 5, padding: 6, compactDrawing: false, terminalCarbons: false, explicitHydrogens: false }) : null;
  function molEl(smiles, label) {
    const wrap = document.createElement("div"); wrap.className = "mol";
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    wrap.appendChild(svg);
    if (drawer) {
      try {
        drawer.draw(smiles, svg, "light", () => sizeSvg(svg), () => { svg.remove(); wrap.textContent = smiles; });
        sizeSvg(svg);
      } catch (e) { svg.remove(); wrap.textContent = smiles; }
    }
    else wrap.textContent = smiles;
    if (label) { const l = document.createElement("div"); l.className = "lbl"; l.textContent = label; wrap.appendChild(l); }
    return wrap;
  }
  function sizeSvg(svg, scale = 1.15, maxW = 160) {
    const vb = (svg.getAttribute("viewBox") || "").split(/\s+/).map(Number);
    if (vb.length !== 4 || !vb[2]) return;
    let w = vb[2] * scale, h = vb[3] * scale;
    if (w > maxW) { h *= maxW / w; w = maxW; }
    svg.setAttribute("width", Math.round(w)); svg.setAttribute("height", Math.round(h));
  }
  function sideEls(side) {
    const out = [];
    if (side === "?") { const b = document.createElement("div"); b.className = "qbox"; b.textContent = "?"; out.push(b); return out; }
    if (typeof side === "string") { const t = document.createElement("div"); t.className = "textres"; t.textContent = side; out.push(t); return out; }
    side.forEach((m, i) => {
      if (i) { const p = document.createElement("span"); p.className = "plus"; p.textContent = "+"; out.push(p); }
      out.push(Array.isArray(m) ? molEl(m[0], m[1]) : molEl(m));
    });
    return out;
  }
  function renderAnswerMols(box, list) {
    box.innerHTML = ""; box.style.display = (list && list.length) ? "flex" : "none";
    (list || []).forEach(([sm, lb]) => box.appendChild(molEl(sm, lb)));
  }
  function renderScheme(s) {
    const box = $("#scheme"); box.innerHTML = "";
    if (!s) { box.classList.remove("on"); return; }
    box.classList.add("on");
    sideEls(s.left).forEach(e => box.appendChild(e));
    const ar = document.createElement("div"); ar.className = "arrow";
    const over = document.createElement("div"); over.className = "over" + (s.over === "?" ? " q" : ""); over.textContent = s.over || ""; ar.appendChild(over);
    ar.insertAdjacentHTML("beforeend", '<svg class="shaft" viewBox="0 0 100 16" preserveAspectRatio="none"><line x1="0" y1="8" x2="92" y2="8"/><polygon points="90,3 100,8 90,13"/></svg>');
    if (s.under) { const u = document.createElement("div"); u.className = "under"; u.textContent = s.under; ar.appendChild(u); }
    box.appendChild(ar);
    sideEls(s.right).forEach(e => box.appendChild(e));
    if (s.extra?.length) { const ex = document.createElement("div"); ex.className = "extra"; s.extra.forEach(([sm, lb]) => ex.appendChild(molEl(sm, lb))); box.appendChild(ex); }
    if (s.ask) { const k = document.createElement("div"); k.className = "ask"; k.textContent = s.ask; box.appendChild(k); }
  }

  function showQuestion() {
    const q = current(); if (!q) return;
    renderScheme(q.scheme);
    $("#qLecture").textContent = `L${q.lecture}`;
    $("#qTopic").textContent = q.topic;
    $("#qType").textContent = q.type;
    $("#qprompt").textContent = q.prompt;
    $("#hintBox").textContent = q.hint; $("#hintBox").classList.remove("open");
    $("#keyText").textContent = q.key; $("#keyBox").classList.remove("open");
    $("#answerText").textContent = q.key; $("#answerPanel").classList.remove("open"); $("#showBtn").style.display = "";
    renderAnswerMols($("#answerMols"), q.answer); renderAnswerMols($("#keyMols"), q.answer);
    document.querySelectorAll(".self").forEach(b => b.classList.remove("picked"));
    $("#notes").value = "";
    $("#fbCard").style.display = "none"; $("#feedback").innerHTML = ""; $("#chat").innerHTML = "";
    $("#gradeStatus").textContent = "";
    conversation = [];
    clearCanvas(false);
    if (typeof kLoaded !== "undefined" && kLoaded) { const k = K(); if (k) { try { k.setMolecule(""); } catch {} } }
    store.set(LS.qIndex, idx);
    const r = results[q.id];
    const best = r && r.length ? Math.max(...r.map(x => x.score)) : null;
    $("#progressPill").textContent = `${idx + 1}/${order.length}${best != null ? ` · best ${best}/10` : ""}`;
    const allDone = order.length && order.every(id => results[id] && results[id].length);
    $("#doneBanner").classList.toggle("open", !!allDone);
  }

  $("#nextBtn").onclick = () => { idx = (idx + 1) % order.length; showQuestion(); };
  $("#prevBtn").onclick = () => { idx = (idx - 1 + order.length) % order.length; showQuestion(); };
  $("#shuffleBtn").onclick = () => { buildOrder(true); idx = 0; showQuestion(); toast("Shuffled"); };
  $("#hintBtn").onclick = () => $("#hintBox").classList.toggle("open");
  $("#revealBtn").onclick = () => $("#keyBox").classList.toggle("open");

  // ────────────────────────────────────────── canvas
  const board = $("#scroll"), canvas = $("#paper"), ctx = canvas.getContext("2d");
  let strokes = [], redoStack = [], live = null;
  let tool = "pen", color = "#1c1b18", baseSize = 2.5;
  let cssW = 0, cssH = 0, extra = 0;
  const DPR = Math.min(window.devicePixelRatio || 1, 3);

  function sizeCanvas() {
    cssW = board.clientWidth - 1;
    cssH = Math.max(board.clientHeight, 700) + extra;
    canvas.style.width = cssW + "px"; canvas.style.height = cssH + "px";
    canvas.width = Math.round(cssW * DPR); canvas.height = Math.round(cssH * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    redraw();
  }
  window.addEventListener("resize", sizeCanvas);
  $("#moreSpaceBtn").onclick = () => { extra += 500; sizeCanvas(); };

  function strokeStyle(s) {
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    if (s.eraser) { ctx.globalCompositeOperation = "destination-out"; ctx.strokeStyle = "rgba(0,0,0,1)"; }
    else { ctx.globalCompositeOperation = "source-over"; ctx.strokeStyle = s.color; }
  }
  function widthFor(s, p) { const w = s.size * (0.55 + 0.9 * (p ?? 0.5)); return s.eraser ? w * 6 : w; }

  function drawSegment(s, a, b) {
    strokeStyle(s);
    ctx.lineWidth = widthFor(s, (a.p + b.p) / 2);
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
  }
  function drawStroke(s) {
    if (s.img) { ctx.globalCompositeOperation = "source-over"; ctx.drawImage(s.img, s.x, s.y, s.w, s.h); return; }
    if (s.pts.length === 1) { strokeStyle(s); ctx.lineWidth = widthFor(s, s.pts[0].p); ctx.beginPath(); ctx.arc(s.pts[0].x, s.pts[0].y, ctx.lineWidth / 2, 0, Math.PI * 2); ctx.fillStyle = ctx.strokeStyle; ctx.fill(); return; }
    for (let i = 1; i < s.pts.length; i++) drawSegment(s, s.pts[i - 1], s.pts[i]);
  }
  function redraw() {
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.restore();
    for (const s of strokes) drawStroke(s);
    ctx.globalCompositeOperation = "source-over";
  }
  function clearCanvas(confirmFirst = true) {
    if (confirmFirst && strokes.length && !confirm("Clear the whole drawing?")) return;
    strokes = []; redoStack = []; live = null; redraw();
  }

  const penOnly = () => store.get(LS.penOnly, true);
  function accepts(e) { return !(penOnly() && e.pointerType === "touch"); }
  function pos(e) { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top, p: e.pointerType === "pen" ? e.pressure : 0.5 }; }

  canvas.addEventListener("pointerdown", (e) => {
    if (!accepts(e) || (e.pointerType === "mouse" && e.button !== 0)) return;
    e.preventDefault();
    canvas.setPointerCapture(e.pointerId);
    live = { color, size: baseSize, eraser: tool === "eraser", pts: [pos(e)], id: e.pointerId };
    drawStroke(live);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!live || e.pointerId !== live.id) return;
    e.preventDefault();
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    for (const ce of evs) { const pt = pos(ce); const last = live.pts[live.pts.length - 1]; live.pts.push(pt); drawSegment(live, last, pt); }
  });
  const end = (e) => { if (!live || e.pointerId !== live.id) return; strokes.push(live); live = null; redoStack = []; };
  canvas.addEventListener("pointerup", end); canvas.addEventListener("pointercancel", end);

  $("#undoBtn").onclick = () => { if (strokes.length) { redoStack.push(strokes.pop()); redraw(); } };
  $("#redoBtn").onclick = () => { if (redoStack.length) { strokes.push(redoStack.pop()); redraw(); } };
  $("#clearBtn").onclick = () => clearCanvas(true);
  $("#sizeRange").oninput = (e) => baseSize = parseFloat(e.target.value);
  document.querySelectorAll(".tool[data-tool]").forEach(b => b.onclick = () => { tool = b.dataset.tool; document.querySelectorAll(".tool[data-tool]").forEach(x => x.classList.toggle("active", x === b)); });
  document.querySelectorAll(".swatch").forEach(s => s.onclick = () => { color = s.dataset.color; tool = "pen"; document.querySelectorAll(".swatch").forEach(x => x.classList.toggle("active", x === s)); document.querySelectorAll(".tool[data-tool]").forEach(x => x.classList.toggle("active", x.dataset.tool === "pen")); });

  function applyInputMode() {
    const po = penOnly();
    board.classList.toggle("pen-only", po); board.classList.toggle("any-input", !po);
  }

  // Export: white background, trimmed to the drawn area (+margin), downscaled to ≤1568px on the long side.
  function exportPNG() {
    if (!strokes.length) return null;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const s of strokes) {
      if (s.img) { minX = Math.min(minX, s.x); minY = Math.min(minY, s.y); maxX = Math.max(maxX, s.x + s.w); maxY = Math.max(maxY, s.y + s.h); continue; }
      if (!s.eraser) for (const p of s.pts) { minX = Math.min(minX, p.x); minY = Math.min(minY, p.y); maxX = Math.max(maxX, p.x); maxY = Math.max(maxY, p.y); }
    }
    if (!isFinite(minX)) return null;
    const m = 30;
    const x0 = Math.max(0, minX - m), y0 = Math.max(0, minY - m), w = Math.min(cssW, maxX + m) - x0, h = Math.min(cssH, maxY + m) - y0;
    const scale = Math.min(1, 1568 / Math.max(w, h)) * Math.min(DPR, 2);
    const out = document.createElement("canvas");
    out.width = Math.round(w * scale); out.height = Math.round(h * scale);
    const o = out.getContext("2d");
    o.fillStyle = "#fff"; o.fillRect(0, 0, out.width, out.height);
    o.drawImage(canvas, x0 * DPR, y0 * DPR, w * DPR, h * DPR, 0, 0, out.width, out.height);
    return out.toDataURL("image/png").split(",")[1];
  }

  // ────────────────────────────────────────── Build mode (Ketcher structure editor)
  const kFrame = $("#ketcher");
  let kLoaded = false, mode = "draw";
  const K = () => { try { return kFrame.contentWindow && kFrame.contentWindow.ketcher; } catch { return null; } };
  function setMode(m) {
    mode = m;
    document.querySelectorAll("[data-mode]").forEach(b => b.classList.toggle("active", b.dataset.mode === m));
    $("#board").classList.toggle("build", m === "build");
    if (m === "build" && !kLoaded) { kLoaded = true; kFrame.src = "ketcher/index.html"; $("#kStatus").textContent = "Loading editor…"; }
    if (m === "draw") sizeCanvas();
  }
  window.addEventListener("message", (e) => { if (e.data && e.data.type === "ketcher-ready") { $("#kStatus").textContent = ""; } });
  document.querySelectorAll("[data-mode]").forEach(b => b.onclick = () => setMode(b.dataset.mode));

  async function kSnapshot() {
    const w = kFrame.contentWindow; if (!w || !w.snapshotSVG) return null;
    const snap = w.snapshotSVG(); if (!snap) return null;
    const img = new Image();
    const url = URL.createObjectURL(new Blob([snap.svg], { type: "image/svg+xml" }));
    await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url; });
    URL.revokeObjectURL(url);
    let smiles = ""; try { smiles = await K().getSmiles(); } catch {}
    return { img, width: snap.width, height: snap.height, smiles };
  }
  function kBuildPNG(snap) {
    const scale = Math.min(2, 1568 / Math.max(snap.width, snap.height));
    const c = document.createElement("canvas"); c.width = Math.round(snap.width * scale); c.height = Math.round(snap.height * scale);
    const o = c.getContext("2d"); o.fillStyle = "#fff"; o.fillRect(0, 0, c.width, c.height); o.drawImage(snap.img, 0, 0, c.width, c.height);
    return c.toDataURL("image/png").split(",")[1];
  }
  $("#kLoadBtn").onclick = async () => {
    const q = current(), k = K(); if (!k) { toast("Editor still loading"); return; }
    const left = q.scheme && Array.isArray(q.scheme.left) ? q.scheme.left.map(m => Array.isArray(m) ? m[0] : m) : [];
    if (!left.length) { toast("No reactant structure for this question"); return; }
    try { await k.setMolecule(left.join(".")); toast("Reactants loaded"); } catch (e) { toast("Couldn't load: " + e.message); }
  };
  $("#kClearBtn").onclick = async () => { const k = K(); if (k) { try { await k.setMolecule(""); } catch {} } };
  $("#kStampBtn").onclick = async () => {
    const snap = await kSnapshot(); if (!snap) { toast("Nothing to stamp"); return; }
    // place below existing content, scaled to fit the canvas width
    let bottom = 20; for (const s of strokes) { if (s.img) bottom = Math.max(bottom, s.y + s.h); else if (!s.eraser) for (const p of s.pts) bottom = Math.max(bottom, p.y); }
    const maxW = cssW - 40; let w = snap.width, h = snap.height; if (w > maxW) { h *= maxW / w; w = maxW; }
    const y = bottom + 20; if (y + h > cssH) { extra += (y + h - cssH) + 200; sizeCanvas(); }
    strokes.push({ img: snap.img, x: 20, y, w, h }); redoStack = []; redraw();
    setMode("draw"); toast("Stamped — annotate with the Pencil");
    board.scrollTo({ top: Math.max(0, y - 40), behavior: "smooth" });
  };

  // ────────────────────────────────────────── grading
  const SYSTEM = `You are a rigorous but encouraging teaching fellow for Harvard CHEM 17 (Principles of Organic Chemistry, Liau & Matchacheep), helping a student prepare for Exam 3 (alkene additions, epoxides, electrophilic aromatic substitution, enols/enolates, alkylation, aldol, Michael, Claisen).

The student answered either BY HAND with an Apple Pencil, by building the structure in a ChemDraw-style editor (you may also get its SMILES — trust the image for stereo/arrows, the SMILES for connectivity), or both. You receive the question, a hidden answer key and rubric, the student's image(s), and optional typed notes.

How to grade:
- Read the drawing carefully: skeletal structures, wedges/dashes, charges, lone pairs, curved arrows, resonance arrows, reagent labels, text annotations. Handwriting may be messy; give the benefit of the doubt on sloppiness but NOT on chemistry.
- Grade only against the rubric and standard sophomore organic chemistry. Do not invent requirements the rubric does not have.
- Be specific: name the exact atom/bond/arrow that is wrong and what it should be. Never say "looks good" without saying what was checked.
- If the drawing is blank, illegible, or clearly for a different question, give score 0 and explain.
- Score 0–10. 10 = fully correct and complete. 7–9 = right chemistry with a minor omission (a missing charge, missing stereochemistry when required, one missing resonance form). 4–6 = partially correct / right idea with a significant error. 0–3 = wrong mechanism, wrong product, or missing.

Respond with ONLY a JSON object (no markdown fences) with this shape:
{"score": <0-10 integer>, "verdict": "correct" | "partially correct" | "incorrect", "right": ["things the student got right", ...], "wrong": ["specific errors or omissions", ...], "feedback": "2-5 sentences of teaching feedback — what to fix and the underlying concept", "key_takeaway": "one line the student should remember"}`;

  // ── backend: claude.ai account (sample capability) when opened on claude.ai, else the API key
  let sampleFn = null, sampleImages = false;
  const haveSample = () => !!sampleFn;
  (async () => {
    if (!(window.claude && typeof window.claude.use === "function")) return;
    try { sampleFn = await window.claude.use("sample"); } catch { sampleFn = null; }
    if (!sampleFn) return;
    try { const lim = await sampleFn.limits(); sampleImages = !!(lim && lim.images); } catch { sampleImages = false; }
    if (!sampleImages) { sampleFn = null; return; }   // grading needs the drawing; fall back to the key
    $("#backendNote").textContent = "Grading runs on your claude.ai account here — no API key needed.";
    $("#backendNote").style.display = "block";
    $("#apiKeyBlock").style.opacity = ".55";
  })();
  const tierFor = () => ({ "claude-haiku-5-5": "quick", "claude-opus-5-5": "complex" }[store.get(LS.model, "claude-sonnet-5-5")] || "default");
  const sampleErr = (e) => {
    const c = e && e.code;
    if (c === "not_granted") return "You didn't allow this page to use Claude. Reload the page to be asked again.";
    if (c === "rate_limited") return e.reason === "usage_limit" ? "You've hit your claude.ai usage limit — try again later." : "Too many requests at once — wait a moment and try again.";
    if (c === "refused") return "Claude declined this request.";
    if (c === "session_expired") return "Your claude.ai session expired — sign in again.";
    return (e && (e.message || e.code)) || String(e);
  };
  const b64ToBlob = (b64) => { const bin = atob(b64); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return new Blob([u], { type: "image/png" }); };

  // messages: [{role, content: string}], images: base64 PNGs attached to the first user turn
  async function callClaude(messages, { max_tokens = 1500, images = [], system = SYSTEM, json = false } = {}) {
    if (haveSample()) {
      const turns = [{ role: "user", content: system }, ...messages];
      try {
        const r = await sampleFn(turns, { images: images.map(b64ToBlob), modelTier: tierFor(), cache: false });
        return r.text;
      } catch (e) { throw new Error(sampleErr(e)); }
    }
    const apiKey = store.get(LS.key, "");
    if (!apiKey) { throw new Error("Add your Anthropic API key in Settings first (or open this page on claude.ai to use your account)."); }
    const apiMsgs = messages.map((m, i) => (i === 0 && images.length)
      ? { role: m.role, content: [{ type: "text", text: m.content }, ...images.map(d => ({ type: "image", source: { type: "base64", media_type: "image/png", data: d } }))] }
      : m);
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": apiKey, "anthropic-version": "2023-06-01", "content-type": "application/json", "anthropic-dangerous-direct-browser-access": "true" },
      body: JSON.stringify({ model: store.get(LS.model, "claude-sonnet-5-5"), max_tokens, system, messages: apiMsgs })
    });
    if (!res.ok) {
      let msg = `${res.status} ${res.statusText}`;
      try { const j = await res.json(); msg = j.error?.message || msg; } catch {}
      throw new Error(msg);
    }
    const data = await res.json();
    return (data.content || []).filter(c => c.type === "text").map(c => c.text).join("\n").trim();
  }

  function parseJSON(text) {
    const a = text.indexOf("{"), b = text.lastIndexOf("}");
    if (a < 0 || b < 0) throw new Error("Grader returned no JSON: " + text.slice(0, 200));
    return JSON.parse(text.slice(a, b + 1));
  }

  $("#showBtn").onclick = () => {
    $("#answerPanel").classList.add("open"); $("#showBtn").style.display = "none";
    $("#answerPanel").scrollIntoView({ behavior: "smooth", block: "nearest" });
  };
  function recordScore(q, score, verdict) {
    (results[q.id] ||= []).push({ score, verdict, ts: Date.now() });
    store.set(LS.results, results);
    const best = Math.max(...results[q.id].map(x => x.score));
    $("#progressPill").textContent = `${idx + 1}/${order.length} · best ${best}/10`;
    const allDone = order.length && order.every(id => results[id] && results[id].length);
    $("#doneBanner").classList.toggle("open", !!allDone);
  }
  document.querySelectorAll(".self").forEach(b => b.onclick = () => {
    document.querySelectorAll(".self").forEach(x => x.classList.toggle("picked", x === b));
    const s = +b.dataset.self; recordScore(current(), s, s >= 10 ? "correct" : s >= 6 ? "partially correct" : "incorrect");
    toast(s >= 10 ? "Marked correct" : s >= 6 ? "Marked partly" : "Marked missed — it'll show as redo in Progress");
  });

  $("#gradeBtn").onclick = async () => {
    const q = current();
    const png = exportPNG();
    const snap = kLoaded ? await kSnapshot() : null;
    if (!png && !snap) { toast("Draw or build something first"); return; }
    const notes = $("#notes").value.trim();
    const btn = $("#gradeBtn"); btn.disabled = true;
    $("#gradeStatus").innerHTML = '<span class="spinner"></span> Grading…';
    $("#fbCard").style.display = "block"; $("#feedback").innerHTML = ""; $("#chat").innerHTML = "";

    const parts = [];
    if (png) parts.push("a hand drawing (Apple Pencil) — image 1");
    if (snap) parts.push(`a structure built in a ChemDraw-style editor — image ${png ? 2 : 1}` + (snap.smiles ? ` (SMILES as exported by the editor: ${snap.smiles})` : ""));
    const userText = `QUESTION (${q.id}, Lecture ${q.lecture}, ${q.topic}, type: ${q.type}):\n${q.prompt}\n\nANSWER KEY (hidden from student):\n${q.key}\n\nRUBRIC (hidden from student):\n${q.rubric}\n\nSTUDENT'S TYPED NOTES: ${notes || "(none)"}\n\nThe student submitted: ${parts.join("; ")}. The hand drawing may contain a stamped (computer-drawn) structure with hand-drawn arrows/charges on top — treat both as the student's answer. Grade it.`;
    attemptImages = []; if (png) attemptImages.push(png); if (snap) attemptImages.push(kBuildPNG(snap));
    conversation = [{ role: "user", content: userText }];

    try {
      const text = await callClaude(conversation, { images: attemptImages });
      const r = parseJSON(text);
      conversation.push({ role: "assistant", content: text });
      renderFeedback(r);
      recordScore(q, r.score, r.verdict);
      $("#gradeStatus").textContent = "";
    } catch (err) {
      $("#gradeStatus").textContent = "";
      $("#feedback").innerHTML = `<div style="color:var(--bad)">Error: ${escapeHTML(err.message)}</div>`;
    } finally { btn.disabled = false; }
  };

  function renderFeedback(r) {
    const cls = r.score >= 8 ? "good" : r.score >= 5 ? "mid" : "low";
    const li = (arr) => (arr || []).map(x => `<li>${escapeHTML(x)}</li>`).join("");
    $("#feedback").innerHTML = `
      <div class="scorebar"><span class="score">${r.score}<small>/10</small></span><span class="verdict ${cls}">${escapeHTML(r.verdict || "")}</span></div>
      ${r.right?.length ? `<div class="fb-h ok">Right</div><ul class="fb-list">${li(r.right)}</ul>` : ""}
      ${r.wrong?.length ? `<div class="fb-h bad">Fix</div><ul class="fb-list">${li(r.wrong)}</ul>` : ""}
      <div class="fb-text">${escapeHTML(r.feedback || "")}</div>
      ${r.key_takeaway ? `<div class="takeaway">★ ${escapeHTML(r.key_takeaway)}</div>` : ""}`;
  }

  async function ask() {
    const qtext = $("#followup").value.trim();
    if (!qtext || !conversation.length) return;
    $("#followup").value = "";
    const chat = $("#chat");
    chat.insertAdjacentHTML("beforeend", `<div class="msg me">${escapeHTML(qtext)}</div>`);
    const wait = document.createElement("div"); wait.className = "msg ai"; wait.innerHTML = '<span class="spinner"></span>'; chat.appendChild(wait);
    conversation.push({ role: "user", content: `Follow-up from the student (answer in plain prose, not JSON; you can still see the drawing above): ${qtext}` });
    try {
      const text = await callClaude(conversation, { max_tokens: 1200, images: attemptImages });
      conversation.push({ role: "assistant", content: text });
      wait.textContent = text;
    } catch (err) { wait.textContent = "Error: " + err.message; }
  }
  $("#askBtn").onclick = ask;
  $("#followup").addEventListener("keydown", (e) => { if (e.key === "Enter") ask(); });

  // ────────────────────────────────────────── fresh question generation
  const GEN_SYSTEM = `You write practice problems for Harvard CHEM 17 (Principles of Organic Chemistry) Exam 3. Lectures in scope:
L23 Addition to alkenes I (HX, Markovnikov, carbocation rearrangements, acid-catalyzed hydration, oxymercuration, hydroboration-oxidation)
L24 Addition to alkenes II (halogenation via halonium ions, halohydrins, epoxidation with mCPBA, acid- and base-catalyzed epoxide opening, syn vs anti dihydroxylation, meso/racemic analysis)
L25 Electrophilic aromatic substitution I (mechanism via sigma complex, nitration, halogenation, sulfonation, Friedel–Crafts alkylation and acylation, rearrangements, polyalkylation, Clemmensen/Wolff–Kishner)
L26 EAS II (activating/deactivating groups, ortho/para vs meta directors explained with resonance structures, multistep aromatic synthesis and ordering, protecting aniline as acetanilide, blocking groups)
L27 Enols and enolates (tautomerization mechanisms under acid and base, pKa, LDA, kinetic vs thermodynamic enolates, alpha-halogenation, racemization, H/D exchange)
L28 Alkylation (enolate SN2 alkylation, O vs C alkylation, acetoacetic ester and malonic ester syntheses with decarboxylation mechanism, Stork enamine)
L29 Aldol (addition vs condensation, E1cB dehydration, crossed/directed aldol, intramolecular aldol ring-size rules, retrosynthesis)
L30 Michael / conjugate addition (1,2 vs 1,4, Gilman reagents, stabilized enolates as donors, Robinson annulation, resonance of enones)
L31 Claisen (mechanism and why stoichiometric base, Dieckmann, crossed Claisen, failure when no second alpha-H, Claisen→alkylation→decarboxylation synthesis)

Write questions in the style of the actual exam: a drawn reaction scheme (given as SMILES) with a ? for what the student must draw, and a short prompt. Mix types: "product" (draw major product with regio/stereo), "mechanism" (full curved-arrow mechanism with intermediates), "synthesis" (propose a route / give reagents), "concept" (explain with a drawing: resonance, directing effects, why a reaction fails, meso vs racemic). Use realistic, exam-level substrates; vary ring sizes, substituents, and stereochemistry. Avoid duplicating the existing questions listed by the user.

Output ONLY a JSON array (no markdown fences). Each element:
{"lecture": 23, "topic": "short topic", "type": "product|mechanism|synthesis|concept",
 "prompt": "what the student sees, 1-3 sentences; refer to structures as 'the alkene shown' etc. since the scheme is drawn",
 "hint": "one-line nudge", "key": "full correct answer, 2-5 sentences, names the product and key intermediates",
 "rubric": "hidden grading guide: exactly what earns full / partial / zero credit; name the specific regio/stereo/arrow/intermediate checks and common wrong answers",
 "answer": [["SMILES","label"], ...] — the product(s) and key intermediates to DRAW in the answer (2-4 entries),
 "scheme": {"left": ["SMILES", ...] or "?", "over": "reagents above arrow (or ? for synthesis)", "under": "conditions below arrow, optional", "right": "?" or [["SMILES","label"], ...], "extra": [["SMILES","label"], ...] optional reagent structures, "ask": "optional 3-6 word caption"}}
SMILES rules: valid, parseable, aromatic rings as c1ccccc1, nitro as [N+](=O)[O-], use [C@H]/[C@@H] and / \\ only when stereo is part of the question. Keep molecules ≤ 14 heavy atoms.`;

  async function generateQuestions(n = 10) {
    const btns = document.querySelectorAll(".genBtn"); btns.forEach(b => b.disabled = true);
    const status = $("#genStatus"); status.innerHTML = '<span class="spinner"></span> Writing fresh questions… (30–60 s)';
    try {
      const picked = [...enabledLectures].sort((a, b) => a - b);
      const existing = ALL.map(q => `${q.id} L${q.lecture} ${q.type}: ${q.prompt.slice(0, 90)}`).join("\n");
      const msg = [{ role: "user", content: `Write ${n} new questions spread across lectures ${picked.map(l => "L" + l).join(", ")} (at least 3 mechanism, 2 concept/reasoning, 2 synthesis, rest product). Existing questions to avoid duplicating:\n${existing}` }];
      const text = await callClaude(msg, { max_tokens: 12000, system: GEN_SYSTEM });
      const a = text.indexOf("["), b = text.lastIndexOf("]");
      let arr = JSON.parse(text.slice(a, b + 1));
      const gen = (store.get("c17.gen", 0) || 0) + 1; store.set("c17.gen", gen);
      const good = [];
      arr.forEach((q, i) => {
        if (!q || !q.prompt || !q.key || !q.rubric || !q.lecture) return;
        q.id = `G${gen}-${String(i + 1).padStart(2, "0")}`; q.lecture = +q.lecture; q.topic = q.topic || LECTURE_NAMES[q.lecture] || "";
        q.type = ["product", "mechanism", "synthesis", "concept"].includes(q.type) ? q.type : "product"; q.hint = q.hint || "";
        if (q.scheme && !validScheme(q.scheme)) delete q.scheme;
        if (Array.isArray(q.answer)) { q.answer = q.answer.filter(e => Array.isArray(e) && smilesOK(e[0])); if (!q.answer.length) delete q.answer; } else delete q.answer;
        good.push(q);
      });
      if (!good.length) throw new Error("The model returned no usable questions — try again.");
      custom = custom.concat(good); store.set("c17.custom", custom); ALL = BASE.concat(custom);
      buildOrder(false); idx = order.indexOf(good[0].id); if (idx < 0) idx = 0; showQuestion();
      status.textContent = ""; stats.classList.remove("open"); toast(`${good.length} fresh questions added`);
    } catch (err) { status.textContent = "Error: " + err.message; }
    finally { btns.forEach(b => b.disabled = false); }
  }
  function smilesOK(s) { if (!drawer || typeof s !== "string" || !s.trim()) return false; const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); let ok = true; try { drawer.draw(s, svg, "light", () => {}, () => { ok = false; }); } catch { ok = false; } return ok && svg.querySelector("line,path,text") != null; }
  function validScheme(s) {
    const side = (x) => x === "?" || typeof x === "string" || (Array.isArray(x) && x.length && x.every(m => Array.isArray(m) ? smilesOK(m[0]) : smilesOK(m)));
    if (!side(s.left) || !side(s.right)) return false;
    if (s.extra) { s.extra = s.extra.filter(e => Array.isArray(e) && smilesOK(e[0])); if (!s.extra.length) delete s.extra; }
    return true;
  }
  document.querySelectorAll(".genBtn").forEach(b => b.onclick = () => generateQuestions(10));
  $("#delGenBtn").onclick = () => { if (!custom.length || !confirm(`Delete all ${custom.length} generated questions?`)) return; custom = []; store.set("c17.custom", []); ALL = BASE.slice(); buildOrder(false); idx = 0; showQuestion(); stats.classList.remove("open"); };

  // ────────────────────────────────────────── settings & stats
  const settings = $("#settingsModal");
  $("#settingsBtn").onclick = () => {
    $("#apiKey").value = store.get(LS.key, "");
    $("#model").value = store.get(LS.model, "claude-sonnet-5-5");
    $("#penOnly").checked = penOnly();
    const lf = $("#lectureFilter"); lf.innerHTML = "";
    for (const L of LECTURES) {
      lf.insertAdjacentHTML("beforeend", `<label><input type="checkbox" data-l="${L}" ${enabledLectures.has(L) ? "checked" : ""}> L${L} · ${LECTURE_NAMES[L] || ""}</label>`);
    }
    settings.classList.add("open");
  };
  $("#closeSettings").onclick = () => {
    store.set(LS.key, $("#apiKey").value.trim());
    store.set(LS.model, $("#model").value);
    store.set(LS.penOnly, $("#penOnly").checked);
    const picked = [...document.querySelectorAll("#lectureFilter input:checked")].map(i => +i.dataset.l);
    const changed = picked.length !== enabledLectures.size || picked.some(l => !enabledLectures.has(l));
    enabledLectures = new Set(picked.length ? picked : LECTURES);
    store.set(LS.lectures, [...enabledLectures]);
    applyInputMode();
    settings.classList.remove("open");
    if (changed) { buildOrder(false); idx = 0; showQuestion(); }
  };

  const stats = $("#statsModal");
  $("#statsBtn").onclick = () => {
    const body = $("#statsBody"); body.innerHTML = "";
    const attempted = Object.keys(results).length;
    const scores = Object.values(results).map(a => Math.max(...a.map(x => x.score)));
    const avg = scores.length ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1) : "—";
    body.insertAdjacentHTML("beforeend", `<div class="stat"><span>Questions attempted</span><b>${attempted} / ${ALL.length}</b></div>${custom.length ? `<div class="stat"><span>Generated on this device</span><b>${custom.length}</b></div>` : ""}<div class="stat"><span>Average best score</span><b>${avg}</b></div>`);
    for (const L of LECTURES) {
      const qs = ALL.filter(q => q.lecture === L);
      const done = qs.filter(q => results[q.id]);
      const best = done.map(q => Math.max(...results[q.id].map(x => x.score)));
      const la = best.length ? (best.reduce((a, b) => a + b, 0) / best.length).toFixed(1) : "—";
      const weak = qs.filter(q => results[q.id] && Math.max(...results[q.id].map(x => x.score)) < 7).map(q => q.id).join(", ");
      body.insertAdjacentHTML("beforeend", `<div class="stat"><span>L${L} · ${LECTURE_NAMES[L] || ""}</span><span style="text-align:right"><b>${done.length}/${qs.length}</b> <span class="hint">avg ${la}</span>${weak ? `<br><span style="color:var(--bad);font-size:12px">redo ${weak}</span>` : ""}</span></div>`);
    }
    stats.classList.add("open");
  };
  $("#closeStats").onclick = () => stats.classList.remove("open");
  $("#resetStats").onclick = () => { if (confirm("Reset all progress?")) { results = {}; store.set(LS.results, {}); stats.classList.remove("open"); showQuestion(); } };
  [settings, stats].forEach(m => m.addEventListener("click", (e) => { if (e.target === m) m.classList.remove("open"); }));

  // ────────────────────────────────────────── helpers & boot
  function escapeHTML(s) { return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
  let toastTimer; function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 1600); }

  const savedOrder = store.get(LS.order, null);
  if (savedOrder && savedOrder.every(id => ALL.some(q => q.id === id)) && savedOrder.length) { order = savedOrder; idx = Math.min(store.get(LS.qIndex, 0), order.length - 1); }
  else buildOrder(false);
  applyInputMode();
  sizeCanvas();
  showQuestion();
  setTimeout(() => { if (!haveSample() && !store.get(LS.key, "")) toast("Add an API key in Settings to enable Claude checking"); }, 4000);
})();
