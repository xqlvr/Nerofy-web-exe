"use strict";
/* ============================================================
   Nerofy Web — status, mesin audio, pemutar penuh, lirik, video lirik, mashup
   ============================================================ */

/* ---------- ikon (gaya SF Symbols: garis bulat, lembut) ---------- */
const ICN = {
  home: '<path d="M4 11.2 12 4l8 7.2V19a1.5 1.5 0 0 1-1.5 1.5H15v-5.2H9v5.2H5.5A1.5 1.5 0 0 1 4 19z"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  lib: '<rect x="3.5" y="8.2" width="17" height="11.8" rx="3.2"/><path d="M7 5h10M9.5 2.4h5"/>',
  tune: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/>',
  play: '<path d="M8 5.7v12.6a1 1 0 0 0 1.5.86l10.2-6.3a1 1 0 0 0 0-1.72L9.5 4.84A1 1 0 0 0 8 5.7z"/>',
  pause: '<rect x="6.3" y="4.8" width="4" height="14.4" rx="1.4"/><rect x="13.7" y="4.8" width="4" height="14.4" rx="1.4"/>',
  prev: '<rect x="4.6" y="5.8" width="2.6" height="12.4" rx="1.3"/><path d="M19.6 6.9v10.2a.9.9 0 0 1-1.4.76l-7.7-5.1a.9.9 0 0 1 0-1.52l7.7-5.1a.9.9 0 0 1 1.4.76z"/>',
  next: '<rect x="16.8" y="5.8" width="2.6" height="12.4" rx="1.3"/><path d="M4.4 6.9v10.2a.9.9 0 0 0 1.4.76l7.7-5.1a.9.9 0 0 0 0-1.52L5.8 6.14a.9.9 0 0 0-1.4.76z"/>',
  shuffle: '<path d="M3 7h3c3 0 4.5 2 6 5s3 5 6 5h3M3 17h3c1.4 0 2.5-.5 3.4-1.4M14.6 8.4C15.5 7.5 16.6 7 18 7h3M18.5 4.5 21 7l-2.5 2.5M18.5 14.5 21 17l-2.5 2.5"/>',
  repeat: '<path d="M4 11V9a3 3 0 0 1 3-3h13M17 3l3 3-3 3M20 13v2a3 3 0 0 1-3 3H4M7 21l-3-3 3-3"/>',
  repeat1: '<path d="M4 11V9a3 3 0 0 1 3-3h13M17 3l3 3-3 3M20 13v2a3 3 0 0 1-3 3H4M7 21l-3-3 3-3"/><path d="M11.2 10.2 12.6 9.4V14"/>',
  heart: '<path d="M12 20.2C7.2 16.6 3.8 13.6 3.8 9.7a4.3 4.3 0 0 1 8.2-1.8 4.3 4.3 0 0 1 8.2 1.8c0 3.9-3.4 6.9-8.2 10.5z"/>',
  more: '<circle cx="5.5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="18.5" cy="12" r="1.9"/>',
  chevl: '<path d="m15 5-7 7 7 7"/>', chevr: '<path d="m9 5 7 7-7 7"/>', chevd: '<path d="m5 9 7 7 7-7"/>', chevu: '<path d="m5 15 7-7 7 7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', close: '<path d="m6 6 12 12M18 6 6 18"/>',
  lyrics: '<path d="M5.5 4.5h13a2.5 2.5 0 0 1 2.5 2.5v7.5a2.5 2.5 0 0 1-2.5 2.5H13l-4.6 3.6V17H5.5A2.5 2.5 0 0 1 3 14.5V7a2.5 2.5 0 0 1 2.5-2.5z"/><path d="M7.5 9.2h9M7.5 12.4h5.5"/>',
  queue: '<path d="M4 6h16M4 12h10M4 18h7"/><path d="M17.5 14.8v5.4l4.2-2.7z" fill="currentColor"/>',
  vol: '<path d="M4 9.6v4.8h3.4l4.6 4V5.6l-4.6 4z"/><path d="M15.6 9a4.2 4.2 0 0 1 0 6M18.2 6.4a8 8 0 0 1 0 11.2"/>',
  vol0: '<path d="M4 9.6v4.8h3.4l4.6 4V5.6l-4.6 4z"/>',
  mute: '<path d="M4 9.6v4.8h3.4l4.6 4V5.6l-4.6 4z"/><path d="m16 9.6 5 4.8M21 9.6l-5 4.8"/>',
  moon: '<path d="M20 14.6A8.2 8.2 0 0 1 9.4 4 8.2 8.2 0 1 0 20 14.6z"/>',
  film: '<rect x="3" y="6" width="13.5" height="12" rx="3.2"/><path d="m16.5 10.4 4.5-2.6v8.4l-4.5-2.6"/>',
  note: '<path d="M9 17.5V6.2l10-2.2v11.3"/><circle cx="6.5" cy="17.7" r="2.6"/><circle cx="16.5" cy="15.5" r="2.6"/>',
  dl: '<path d="M12 4v11M7.6 10.8 12 15.2l4.4-4.4M5 19.5h14"/>',
  trash: '<path d="M5 7h14M9.8 7V4.8h4.4V7M7 7l.9 12.2h8.2L17 7M10.2 10.8v5.4M13.8 10.8v5.4"/>',
  edit: '<path d="M4.2 19.8 5 16 16.6 4.4a2.2 2.2 0 0 1 3.1 3.1L8 19z"/><path d="m14.6 6.4 3 3"/>',
  share: '<path d="M12 15V4M8.2 7.8 12 4l3.8 3.8M5 12.6V18a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5.4"/>',
  folder: '<path d="M3.5 7.4a2.4 2.4 0 0 1 2.4-2.4h3.3l2.1 2.5h6.8a2.4 2.4 0 0 1 2.4 2.4v7.7a2.4 2.4 0 0 1-2.4 2.4H5.9a2.4 2.4 0 0 1-2.4-2.4z"/>',
  mash: '<circle cx="9" cy="12" r="5.4"/><circle cx="15" cy="12" r="5.4"/>',
  user: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.6 20a7.4 7.4 0 0 1 14.8 0"/>',
  check: '<path d="m5 12.6 4.4 4.4L19 7.4"/>',
};
const FILLED = new Set(["play", "pause", "prev", "next", "more"]);
const ic = (n, cls = "") => `<svg class="i ${FILLED.has(n) ? "f " : ""}${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICN[n] || ""}</svg>`;
const icHeart = (on) => (on ? `<svg class="i fs" viewBox="0 0 24 24" aria-hidden="true">${ICN.heart}</svg>` : ic("heart"));

/* ---------- status bersama ---------- */
const okT = (t) => t && (t.local || t.src || t.url);
let favs = load("favs", []).filter(okT), lists = load("lists", {});
for (const k of Object.keys(lists)) lists[k] = lists[k].filter(okT);
let queue = [], at = -1, nowId = "", ctxLabel = "", nowT = null;
let shuffle = load("shuf", false), repeat = load("rep", 0), buf = false, playing = false;
let curDur = 0, curPos = 0, posAt = 0, seeking = false, playSeq = 0, lastLine = -1, lrc = [], lyrFor = "", lyText = "";
const store = new Map();
const LOCAL = [];
const slim = (t) => ({ id: t.id, src: t.src, aid: t.aid, title: t.title, artist: t.artist, album: t.album || "", img: t.img && !t.img.startsWith("data:") ? t.img : "", md: t.md || "", th: t.th && !t.th.startsWith("data:") ? t.th : "", url: t.src === "audius" ? undefined : t.url, prev: t.prev || undefined, full: t.full || undefined, link: t.link, fd: t.fd || undefined });
const persist = () => { save("favs", favs); save("lists", lists); };
const isFav = (t) => !!t && favs.some((f) => f.id === t.id);
const getPl = (n) => (n === "__fav" ? favs : lists[n] || []);
const plTitle = (n) => (n === "__fav" ? "Disukai" : n);
const thumb = (t) => t.th || t.md || t.img || coverFallback(t.id);
const mid = (t) => t.md || t.img || t.th || coverFallback(t.id);
const big = (t) => t.img || t.md || t.th || coverFallback(t.id);
const img = (t, cls, src) => `<img class="${cls}" alt="" loading="lazy" decoding="async" data-fb="${esc(t.id)}" src="${esc(src || thumb(t))}">`;
document.addEventListener("error", (e) => { const i = e.target; if (i && i.tagName === "IMG" && i.dataset && i.dataset.fb) { i.src = coverFallback(i.dataset.fb); delete i.dataset.fb; } }, true);

let snT;
function snack(m) { const s = $("snack"); s.textContent = m; s.hidden = false; s.style.animation = "none"; void s.offsetWidth; s.style.animation = ""; clearTimeout(snT); snT = setTimeout(() => (s.hidden = true), 3200); }

/* ---------- warna latar ---------- */
function setTint(c) {
  const r = document.documentElement.style;
  r.setProperty("--th", c[0]); r.setProperty("--ts", c[1] + "%"); r.setProperty("--tl", c[2] + "%");
  document.body.classList.add("has-tint");
}
let npLayer = 0;
function setNpBg(url) {
  const a = $("np-bg1"), b = $("np-bg2"), cur = npLayer ? b : a, nxt = npLayer ? a : b;
  nxt.style.setProperty("--img", `url("${url.replace(/"/g, "%22")}")`); nxt.classList.add("on"); cur.classList.remove("on"); npLayer ^= 1;
}

/* ============================================================
   Mesin audio
   A: elemen dengan CORS (bisa lewat equalizer). P: cadangan tanpa CORS.
   ============================================================ */
const A = new Audio(), P = new Audio();
A.crossOrigin = "anonymous"; A.preload = P.preload = "auto";
let AU = A, usedAlt = false, corsFailed = false, curSrc = "";
let volume = load("vol", 0.8), muted = false, speed = 1;
A.volume = P.volume = volume;
const HZ = [60, 230, 910, 3600, 14000];
let gains = load("eq", [0, 0, 0, 0, 0]), eqCtx = null, eqF = [], eqOk = false;
const PRE = { Normal: [0, 0, 0, 0, 0], Bass: [7, 4, 0, 0, 1], Vokal: [-2, 0, 3, 4, 1], Jernih: [0, -1, 0, 3, 5], Pop: [-1, 2, 4, 2, -1], Rock: [5, 3, -1, 3, 5], Jazz: [3, 2, -2, 2, 4], Akustik: [3, 2, 1, 2, 3] };

function eqPrepare() {
  if (eqCtx) { if (eqCtx.state === "suspended") eqCtx.resume().catch(() => {}); return; }
  try {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    eqCtx = new AC();
    const src = eqCtx.createMediaElementSource(A);
    eqF = HZ.map((f, i) => { const n = eqCtx.createBiquadFilter(); n.type = i === 0 ? "lowshelf" : i === 4 ? "highshelf" : "peaking"; n.frequency.value = f; n.Q.value = 1; n.gain.value = gains[i]; return n; });
    let node = src; eqF.forEach((n) => { node.connect(n); node = n; }); node.connect(eqCtx.destination);
    eqOk = true; if (eqCtx.state === "suspended") eqCtx.resume().catch(() => {});
  } catch (e) { eqCtx = null; eqOk = false; }
}
function applyEq() { save("eq", gains); eqF.forEach((n, i) => (n.gain.value = gains[i])); eqMark(); }

function loadSrc(url, startAt = 0, autoplay = true) {
  curSrc = url; usedAlt = false; corsFailed = false;
  AU = A; P.pause(); P.removeAttribute("src");
  A.crossOrigin = "anonymous"; A.src = url; A.playbackRate = speed;
  if (startAt) A.currentTime = startAt;
  if (autoplay) A.play().catch(() => {});
}
function onAudioError(a) {
  if (a !== AU || !curSrc) return;
  if (a === A && !corsFailed) { /* server tanpa CORS: putar lewat elemen biasa (tanpa equalizer) */
    corsFailed = true; const t0 = A.currentTime || 0; A.pause(); A.removeAttribute("src"); A.load();
    AU = P; P.src = curSrc; P.playbackRate = speed; if (t0) P.currentTime = t0; P.play().catch(() => {}); return;
  }
  if (nowT && nowT.full && !usedAlt && nowT.alt) { /* versi penuh gagal: pakai pratinjau */
    usedAlt = true; corsFailed = false; snack("Versi penuh tidak tersedia, memutar pratinjau 30 dtk"); const u = nowT.alt; curSrc = u; AU = A; P.pause(); A.crossOrigin = "anonymous"; A.src = u; A.play().catch(() => {}); return;
  }
  buf = false; state(); snack("Lagu ini tidak bisa diputar.");
}
for (const a of [A, P]) {
  a.onplay = a.onpause = () => { if (a === AU) { buf = false; state(); } };
  a.onwaiting = () => { if (a === AU) { buf = true; state(); } };
  a.onplaying = () => { if (a === AU) { buf = false; state(); } };
  a.ontimeupdate = () => { if (a === AU) setPos(a.currentTime, a.duration); };
  a.onended = () => { if (a === AU) step(1, true); };
  a.onerror = () => onAudioError(a);
}

async function play(list, i, label) {
  const t0 = list[i]; if (!t0) return;
  eqPrepare();                                  /* di dalam gestur klik, supaya AudioContext boleh jalan */
  stopMx();
  queue = list.slice(); at = i; ctxLabel = label || ""; buf = true;
  const my = ++playSeq; show(t0); state();
  let t = t0;
  if (!t0.local) { try { t = await Promise.race([fullOf(t0), sleep(3500).then(() => t0)]); } catch (e) { t = t0; } }
  if (my !== playSeq) return;
  nowT = t.full && t0.prev ? { ...t, alt: t0.url } : t;
  const u = streamUrl(nowT); if (!u) { buf = false; state(); return snack("Lagu ini tidak punya audio."); }
  curDur = 0; loadSrc(u);
  saveQ(); markNow(); renderNpQueueIfOpen();
  prefetch();
}
function prefetch() { const n = queue[(at + 1) % Math.max(1, queue.length)]; if (n && n.id !== nowId) { fetchLrc(n).catch(() => {}); if (n.prev) fullOf(n).catch(() => {}); } }
const saveQ = () => save("queue", queue.filter((t) => !t.local).slice(0, 200).map(slim));
function step(d, auto) {
  if (!queue.length) return;
  if (auto && repeat === 2) { AU.currentTime = 0; AU.play().catch(() => {}); return; }
  let n;
  if (shuffle && queue.length > 1) n = (at + 1 + Math.floor(Math.random() * (queue.length - 1))) % queue.length;
  else { n = at + d; if (n >= queue.length || n < 0) { if (auto && repeat === 0) { AU.pause(); AU.currentTime = 0; return; } n = (n + queue.length) % queue.length; } }
  if (!auto && d < 0 && AU.currentTime > 3) { AU.currentTime = 0; return; }   /* seperti pemutar Apple: tekan sebelumnya memulai ulang */
  play(queue, n, ctxLabel);
}
const toggle = () => { if (MX.on) return mxToggle(); if (!AU.src && !curSrc) return; eqPrepare(); AU.paused ? AU.play().catch(() => {}) : AU.pause(); };
function seekTo(sec) { if (isFinite(AU.duration) && AU.duration > 0) AU.currentTime = Math.max(0, Math.min(AU.duration, sec)); }
const vEst = () => { let p = curPos; if (!AU.paused && posAt) p += Math.min(1.2, (performance.now() - posAt) / 1e3) * speed; return p; };

function state() {
  playing = !!curSrc && !AU.paused;
  const ico = buf && !playing ? '<svg class="i spin" viewBox="0 0 24 24" style="animation:rot 1s linear infinite"><path d="M12 4a8 8 0 1 0 8 8" /></svg>' : ic(playing ? "pause" : "play");
  for (const id of ["d-play", "np-play", "v-play", "i-play"]) $(id).innerHTML = ico;
  islandState();
  document.body.classList.toggle("playing", playing);
  $("np").classList.toggle("paused", !playing);
  document.title = nowT || queue[at] ? `${playing ? "▶ " : ""}${(queue[at] || nowT).title} · ${(queue[at] || nowT).artist} — Nerofy` : "Nerofy";
  if ("mediaSession" in navigator) try { navigator.mediaSession.playbackState = playing ? "playing" : "paused"; } catch (e) { /* abaikan */ }
}
let lastMs = 0;
function setPos(p, d) {
  curPos = p || 0; posAt = performance.now(); curDur = isFinite(d) ? d : 0;
  $("d-cur").textContent = $("np-cur").textContent = fmt(p); const pv = curDur > 0 && curDur <= 45; $("d-dur").textContent = $("np-dur").textContent = pv ? "" : fmt(curDur);
  const f = curDur > 0 ? Math.min(1, p / curDur) : 0;
  if (!seeking) for (const id of ["d-range", "np-range"]) { const r = $(id); r.value = f * 1000; r.style.setProperty("--p", f * 100 + "%"); }
  $("d-prog").style.setProperty("--w", f * 100 + "%");
  $("v-prog").style.width = f * 100 + "%"; $("is-prog").style.width = f * 100 + "%";
  $("np-prev").hidden = true;
  lyricTick(p);
  if ("mediaSession" in navigator && curDur > 0 && performance.now() - lastMs > 1000) { lastMs = performance.now(); try { navigator.mediaSession.setPositionState({ duration: curDur, position: Math.min(p, curDur), playbackRate: speed }); } catch (e) { /* abaikan */ } }
}
function setModes() {
  for (const id of ["d-shuf", "np-shuf"]) $(id).setAttribute("aria-pressed", shuffle);
  for (const id of ["d-rep", "np-rep"]) { const b = $(id); b.setAttribute("aria-pressed", repeat > 0); b.innerHTML = ic(repeat === 2 ? "repeat1" : "repeat"); }
}
function setVolume(v, silent) {
  volume = Math.max(0, Math.min(1, v)); A.volume = P.volume = volume; A.muted = P.muted = muted = volume === 0;
  for (const id of ["d-vol", "np-vol"]) { const r = $(id); r.value = volume * 100; r.style.setProperty("--p", volume * 100 + "%"); }
  $("d-vol-ic").innerHTML = ic(volume === 0 ? "mute" : "vol"); if (!silent) save("vol", volume);
}
let preMute = 0.8;
function toggleMute() { if (volume > 0) { preMute = volume; setVolume(0, true); } else setVolume(preMute || 0.8); }
function setSpeed(v) { speed = v; A.playbackRate = P.playbackRate = v; snack("Kecepatan " + v + "×"); }
let sleepT, sleepMin = 0;
function setSleep(min) {
  clearTimeout(sleepT); sleepMin = min;
  if (min) { sleepT = setTimeout(() => { AU.pause(); setSleep(0); snack("Timer tidur: musik dihentikan"); }, min * 60000); snack("Musik berhenti dalam " + min + " menit"); }
  $$("#sleep button").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.sleep === min));
}

/* ---------- riwayat ---------- */
function addHist(t) {
  if (t.local) return;
  const h = load("hist", []).filter((x) => x.id !== t.id); h.unshift(slim(t)); save("hist", h.slice(0, 40));
  const pc = load("plays", {}), e = pc[t.id] || { n: 0 }; e.t = slim(t); e.n++; pc[t.id] = e;
  const ks = Object.keys(pc); if (ks.length > 200) for (const k of ks.sort((a, b) => pc[a].n - pc[b].n).slice(0, 50)) delete pc[k];
  save("plays", pc); if (typeof onHistChanged === "function") onHistChanged();
}
function markNow() { $$("[data-rid]").forEach((e) => e.classList.toggle("now", e.dataset.rid === nowId)); }

/* ---------- tampilkan lagu yang sedang diputar ---------- */
function show(t) {
  nowId = t.id; lastLine = -1; nowT = t;
  const tt = $("d-t"), ta = $("d-a");
  tt.textContent = $("np-t").textContent = t.title; ta.textContent = $("np-a").textContent = t.artist;
  const im = $("d-img"); im.dataset.fb = t.id; im.src = mid(t);
  const ci = $("np-img"); ci.dataset.fb = t.id; ci.src = big(t);
  setNpBg(mid(t));
  $("np-ctx").textContent = ctxLabel || (t.local ? "Di komputer" : "Nerofy");
  $("dock").hidden = false; document.body.classList.remove("nodock");
  $("is-t").textContent = t.title; $("is-a").textContent = t.artist; { const ii = $("is-img"); ii.dataset.fb = t.id; ii.src = mid(t); } islandPeek();
  heart(); markNow(); addHist(t); setPos(0, 0); loadLyrics(t);
  if (npOpen() && $("np-tabs").dataset.tab === "queue") renderNpQueue();
  if (vOn()) vRenderNow();
  tintOf(t).then((c) => { if (nowId === t.id) setTint(c); });
  if ("mediaSession" in navigator) try { navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: t.artist, album: t.album || "", artwork: t.local ? [] : [{ src: mid(t), sizes: "600x600" }, { src: big(t), sizes: "1200x1200" }] }); } catch (e) { /* abaikan */ }
}
function heart() {
  const t = queue[at], on = isFav(t);
  for (const id of ["d-fav", "np-fav"]) { const b = $(id); b.innerHTML = icHeart(on); b.classList.toggle("on", on); }
}
if ("mediaSession" in navigator) {
  const ms = (a, f) => { try { navigator.mediaSession.setActionHandler(a, f); } catch (e) { /* tidak didukung */ } };
  ms("play", () => toggle()); ms("pause", () => toggle()); ms("previoustrack", () => step(-1)); ms("nexttrack", () => step(1));
  ms("seekto", (d) => seekTo(d.seekTime)); ms("seekbackward", () => seekTo(AU.currentTime - 10)); ms("seekforward", () => seekTo(AU.currentTime + 10));
}

/* ============================================================
   Pemutar penuh
   ============================================================ */
const npOpen = () => $("np").classList.contains("on");
function openNP() { $("np").classList.add("on"); $("np").setAttribute("aria-hidden", "false"); lastLine = -2; lyricTick(vEst()); npTimer(true); }
function closeNP() { if (vOn()) setNpTab("lyrics"); $("np").classList.remove("on"); $("np").setAttribute("aria-hidden", "true"); npTimer(false); }
let npIv = 0;
function npTimer(on) { clearInterval(npIv); if (on) npIv = setInterval(() => { if (lrc.length && $("np-tabs").dataset.tab === "lyrics") lyricTick(vEst() + 0.1); }, 110); }
function setNpTab(tab) {
  const t = $("np-tabs"); if (t.dataset.tab === tab && tab !== "video") { /* tetap */ }
  t.dataset.tab = tab; $$("#np-tabs button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.nptab === tab));
  $("np-lyrics-wrap").hidden = tab !== "lyrics"; $("np-queue").hidden = tab !== "queue";
  if (tab === "queue") renderNpQueue();
  if (tab === "video") vStart(); else vStop();
  if (tab === "lyrics") { lastLine = -2; lyricTick(vEst()); }
}
function renderNpQueue() {
  const from = Math.max(0, at - 2), win = queue.slice(from, from + 100);
  store.set("queue", queue);
  $("np-queue").innerHTML = `<div class="sh" style="margin:6px 8px 10px"><h2 style="font-size:20px">Antrean</h2><small>${queue.length} lagu</small></div><div class="list">` + win.map((t, i) => row(t, "queue", from + i)).join("") + "</div>";
  const n = $("np-queue").querySelector(".now"); if (n) n.scrollIntoView({ block: "center" });
}
const renderNpQueueIfOpen = () => { if (npOpen() && $("np-tabs").dataset.tab === "queue") renderNpQueue(); };

/* ---------- lirik ---------- */
async function loadLyrics(t) {
  if (lyrFor === t.id) return;
  lyrFor = t.id; lrc = []; lastLine = -1; lyText = "";
  const L = $("lyrics"); L.className = ""; L.innerHTML = '<p class="none">Memuat lirik…</p>';
  let r = null; try { r = await fetchLrc(t); } catch (e) { /* tanpa lirik */ }
  if (lyrFor !== t.id) return;
  const syn = r?.syncedLyrics ? parseLrc(r.syncedLyrics) : [];
  lyText = r?.plainLyrics || (syn.length ? syn.map((x) => x[1]).join("\n") : "");
  if (syn.length) { lrc = syn; L.innerHTML = syn.map((x, i) => `<p data-ly="${i}">${esc(x[1])}</p>`).join(""); }
  else if (r?.plainLyrics) { L.className = "plain"; L.innerHTML = r.plainLyrics.split(/\n{2,}/).map((b) => `<p>${esc(b).replace(/\n/g, "<br>")}</p>`).join(""); }
  else L.innerHTML = `<p class="none">${t.local ? "Lirik tidak tersedia untuk file lokal." : "Lirik belum tersedia untuk lagu ini."}</p>`;
  L.scrollTop = 0; lastLine = -2; lyricTick(vEst()); if (vOn()) vRenderNow();
}
const lyOff = () => { const v = load("lyoff", {})[nowId]; return v !== undefined ? v : 0; };
const lyPrev = () => curDur > 0 && curDur <= 45;
const lySynced = () => !lyPrev() || load("lyoff", {})[nowId] !== undefined;
let lySize = load("lysz", 1);
function lyricTick(s) {
  if (!lrc.length) { $("ly-hint").hidden = true; return; }
  s += lyOff();
  const un = !lySynced(); $("ly-hint").hidden = !(un && npOpen());
  let k = -1; if (!un) while (k + 1 < lrc.length && lrc[k + 1][0] <= s) k++;
  if (k === lastLine) return; lastLine = k;
  const ps = $("lyrics").children; if (ps.length !== lrc.length) return;
  for (let i = 0; i < ps.length; i++) {
    const p = ps[i]; p.classList.toggle("on", i === k);
    p.style.setProperty("--d", k < 0 ? 0 : Math.min(4, Math.abs(i - k)));
    if (i !== k) p.style.animation = "";
  }
  if (k >= 0) {
    const t0 = lrc[k][0], t1 = lrc[k + 1] ? lrc[k + 1][0] : t0 + 4, d = Math.min(9, Math.max(1, t1 - t0));
    ps[k].style.animation = `fillk ${d}s linear ${-Math.max(0, s - t0)}s forwards`;
    if (npOpen() && $("np-tabs").dataset.tab === "lyrics" && $("lyrics").dataset.st !== "poster") { const L = $("lyrics"); L.scrollTo({ top: ps[k].offsetTop - L.clientHeight * 0.34, behavior: "smooth" }); }
  }
  if (vOn()) vSyncLine();
}
function lySync(i) {
  const o = load("lyoff", {}); o[nowId] = Math.round((lrc[i][0] - vEst() - 0.12) * 10) / 10;
  const ks = Object.keys(o); if (ks.length > 300) delete o[ks[0]];
  save("lyoff", o); lastLine = -2; lyricTick(vEst()); snack("Lirik diselaraskan ke baris ini");
}
const LST = [["classic", "Klasik"], ["center", "Tengah"], ["poster", "Poster"]]; let lst = load("lst", "classic");
function lyStyle(next) {
  if (next) { const i = LST.findIndex((x) => x[0] === lst); lst = LST[(i + 1) % LST.length][0]; save("lst", lst); }
  if (!LST.some((x) => x[0] === lst)) lst = "classic";
  $("lyrics").dataset.st = lst; $("ly-style").textContent = LST.find((x) => x[0] === lst)[1];
  if (next) { lastLine = -2; lyricTick(vEst()); }
}
function lyTool(a) {
  const L = $("lyrics");
  if (a === "st") return lyStyle(true);
  if (a === "sz-" || a === "sz+") { lySize = Math.min(1.6, Math.max(0.75, lySize + (a === "sz+" ? 0.1 : -0.1))); save("lysz", lySize); L.style.setProperty("--ls", lySize); return; }
  if (a === "off-" || a === "off+") {
    const o = load("lyoff", {}); o[nowId] = Math.round(((o[nowId] || 0) + (a === "off+" ? 0.5 : -0.5)) * 10) / 10;
    save("lyoff", o); snack("Lirik " + (o[nowId] >= 0 ? "+" : "") + o[nowId].toFixed(1) + " detik"); lastLine = -2; lyricTick(vEst()); return;
  }
  if (a === "copy") { if (!lyText) return snack("Belum ada lirik untuk disalin"); navigator.clipboard && navigator.clipboard.writeText(lyText).then(() => snack("Lirik disalin")).catch(() => snack("Tidak bisa menyalin")); }
}

/* ============================================================
   Video lirik: latar sinematik, lirik kata demi kata, watermark
   ============================================================ */
const VST = [["rain", "Hujan"], ["snow", "Salju"], ["dusk", "Senja"], ["clean", "Sampul"]];
let vst = load("vst", "rain"), vRaf = 0, vParts = [], vW = 0, vHh = 0, vT = 0, vIdle = 0, vCur = -9;
const vOn = () => !$("vid").hidden;
const wmText = () => load("wm", "") || "Nerofy";
const R = Math.random;
function vWm() { const on = load("wmon", true); $("v-wm").hidden = !on; $("v-wmt").textContent = wmText(); }
function vApplyStyle() {
  if (!VST.some((x) => x[0] === vst)) vst = "rain";
  $("vid").dataset.s = vst; $("v-scene").textContent = VST.find((x) => x[0] === vst)[1]; vInitParts();
}
function vNew(init) {
  const W = vW || 800, Hh = vHh || 500;
  if (vst === "rain") return { x: R() * (W + 160) - 40, y: init ? R() * Hh : -40, l: 14 + R() * 26, v: 700 + R() * 600, a: 0.1 + R() * 0.3 };
  if (vst === "snow") return { x: R() * W, y: init ? R() * Hh : -10, r: 1 + R() * 2.8, v: 28 + R() * 70, ph: R() * 6.28, a: 0.35 + R() * 0.5 };
  return { x: R() * W, y: init ? R() * Hh : Hh + 40, r: 10 + R() * 40, v: 6 + R() * 18, ph: R() * 6.28, a: 0.04 + R() * 0.1, h: 18 + R() * 24 };
}
function vInitParts() {
  const cv = $("v-cv"); if (!cv.clientWidth) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2); vW = cv.clientWidth; vHh = cv.clientHeight; cv.width = vW * dpr; cv.height = vHh * dpr; cv.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0);
  vParts = Array.from({ length: vst === "rain" ? 90 : vst === "snow" ? 70 : vst === "dusk" ? 16 : 0 }, () => vNew(true));
}
function vFrame(ts) {
  vRaf = requestAnimationFrame(vFrame); vSyncLine();
  if (ts - vT < 30) return; const dt = Math.min(0.06, (ts - vT) / 1e3 || 0.033); vT = ts;
  const c = $("v-cv").getContext("2d"); c.clearRect(0, 0, vW, vHh);
  for (let i = 0; i < vParts.length; i++) {
    const p = vParts[i];
    if (vst === "rain") { p.y += p.v * dt; p.x -= p.v * dt * 0.16; if (p.y > vHh + 40 || p.x < -60) vParts[i] = vNew(false); c.strokeStyle = `rgba(200,218,245,${p.a})`; c.lineWidth = 1; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x - p.l * 0.16, p.y - p.l); c.stroke(); }
    else if (vst === "snow") { p.y += p.v * dt; p.ph += dt * 1.2; p.x += Math.sin(p.ph) * 12 * dt; if (p.y > vHh + 10) vParts[i] = vNew(false); c.fillStyle = `rgba(255,255,255,${p.a})`; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 6.283); c.fill(); }
    else { p.y -= p.v * dt; p.ph += dt * 0.6; p.x += Math.sin(p.ph) * 9 * dt; if (p.y < -60) vParts[i] = vNew(false); c.fillStyle = `hsla(${p.h},60%,78%,${p.a})`; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 6.283); c.fill(); }
  }
}
function vSyncLine() {
  if (!lrc.length) return; const s = vEst() + lyOff() + 0.12; let k = -1;
  if (lySynced()) while (k + 1 < lrc.length && lrc[k + 1][0] <= s) k++;
  if (k !== vCur) vLine(k);
}
function vLine(k, force) {
  const box = $("v-line"), hint = k < 0 && lrc.length && !lySynced();
  const txt = k >= 0 && lrc[k] ? lrc[k][1] : hint ? "Lagu pratinjau 30 dtk dipotong dari tengah lagu. Buka tab Lirik dan klik baris yang sedang terdengar." : "";
  if (!force && vCur === k) return; vCur = k;
  box.querySelectorAll(".v-l:not(.out)").forEach((e) => { e.classList.add("out"); setTimeout(() => e.remove(), 440); });
  if (!txt) return;
  const d = document.createElement("div"); d.className = "v-l";
  d.innerHTML = hint ? `<span style="font-size:.45em;opacity:.85;font-weight:600;animation-delay:0s">${esc(txt)}</span>` : txt === "♪" ? '<span style="font-size:1.2em">♪</span>' : txt.split(/\s+/).map((w, i) => `<span style="animation-delay:${Math.min(i * 45, 400)}ms">${esc(w)}</span>`).join("");
  box.appendChild(d);
}
function vRenderNow() {
  if (!vOn()) return; const t = queue[at]; if (!t) return;
  $("vid").style.setProperty("--vc", `url("${big(t).replace(/"/g, "%22")}")`);
  $("v-bg").style.setProperty("--vc", `url("${big(t).replace(/"/g, "%22")}")`);
  $("v-song").textContent = cleanTitle(t.title) + " — " + mainArtist(t.artist); vCur = -9;
  if (!lrc.length) { $("v-line").querySelectorAll(".v-l").forEach((e) => e.remove()); const d = document.createElement("div"); d.className = "v-l"; d.innerHTML = `<span style="font-size:.5em;opacity:.8;font-weight:600;animation-delay:0s">${lyrFor === t.id && !$("lyrics").textContent.includes("Memuat") ? "Lirik tersinkron belum tersedia untuk lagu ini." : "Memuat lirik…"}</span>`; $("v-line").appendChild(d); return; }
  vSyncLine();
}
function vShowUi() { $("vid").classList.remove("clean"); clearTimeout(vIdle); vIdle = setTimeout(() => { if (vOn()) $("vid").classList.add("clean"); }, 4500); }
function vStart() {
  $("vid").hidden = false; $("vid").dataset.f = load("vfont", "bold"); $("v-font").textContent = { bold: "Tebal", serif: "Serif", thin: "Tipis" }[load("vfont", "bold")];
  vApplyStyle(); vWm(); vRenderNow(); vShowUi(); cancelAnimationFrame(vRaf); vT = 0; vRaf = requestAnimationFrame(vFrame);
}
function vStop() { $("vid").hidden = true; cancelAnimationFrame(vRaf); clearTimeout(vIdle); }
function vCycleScene() { const i = VST.findIndex((x) => x[0] === vst); vst = VST[(i + 1) % VST.length][0]; save("vst", vst); vApplyStyle(); vShowUi(); }
function vCycleFont() { const F = ["bold", "serif", "thin"], i = F.indexOf(load("vfont", "bold")), n = F[(i + 1) % 3]; save("vfont", n); $("vid").dataset.f = n; $("v-font").textContent = { bold: "Tebal", serif: "Serif", thin: "Tipis" }[n]; vShowUi(); }
window.addEventListener("resize", () => { if (vOn()) vInitParts(); });
document.addEventListener("visibilitychange", () => { if (document.hidden) cancelAnimationFrame(vRaf); else if (vOn()) { vT = 0; vRaf = requestAnimationFrame(vFrame); } });

/* ============================================================
   Mashup: dua lagu berjalan bersamaan
   ============================================================ */
const MA = new Audio(), MB = new Audio(); MA.preload = MB.preload = "auto";
const MX = { a: null, b: null, la: [], lb: [], ka: -9, kb: -9, bal: 0.5, off: 0, on: false, play: false, loop: true, slot: "a", iv: 0, res: [] };
const eqp = (x) => [Math.cos(x * Math.PI / 2), Math.sin(x * Math.PI / 2)];
function mxUi() { $("mx-play").innerHTML = ic(MX.play ? "pause" : "play"); $("mx-loop").setAttribute("aria-pressed", MX.loop); }
function mxSlotUi(s) {
  const t = MX[s], im = $("mx-i" + s), card = $("mx-c" + s); card.classList.toggle("has", !!t);
  if (t) im.src = big(t); else im.removeAttribute("src");
  $("mx-t" + s).textContent = t ? t.title : s === "a" ? "Lagu A" : "Lagu B"; $("mx-a" + s).textContent = t ? t.artist : "";
  const bg = $("mx-bg" + s); if (t) bg.style.setProperty("--img", `url("${mid(t).replace(/"/g, "%22")}")`);
}
async function mxSet(s, t) {
  try { t = await fullOf(t); } catch (e) { /* tetap */ }
  const u = streamUrl(t); if (!u) return snack("Lagu ini tidak punya audio yang bisa digabung");
  MX[s] = t; (s === "a" ? MA : MB).src = u; MX["l" + s] = []; MX["k" + s] = -9; mxSlotUi(s);
  if (MX.a && MX.b) { if (MX.play) { MA.currentTime = 0; MB.currentTime = 0; MA.play().catch(() => {}); MB.play().catch(() => {}); } else mxStart(); }
}
function mxStart() {
  if (!MX.a || !MX.b) return snack("Pilih dua lagu dulu");
  if (playing) AU.pause();
  MA.currentTime = 0; MB.currentTime = Math.max(0, MX.off); MX.play = true;
  MA.play().catch(() => snack("Audio tidak bisa diputar")); MB.play().catch(() => {}); mxUi();
}
function mxPause() { MX.play = false; MA.pause(); MB.pause(); mxUi(); }
function mxToggle() { if (MX.play) mxPause(); else if (MA.currentTime > 0 && MX.a && MX.b) { if (playing) AU.pause(); MX.play = true; MA.play().catch(() => {}); MB.play().catch(() => {}); mxUi(); } else mxStart(); }
function stopMx() { if (MX.on && MX.play) mxPause(); }
function mxTick() {
  if (!MX.on) return; const ad = MA.duration || 30, bd = MB.duration || 30, [vA, vB] = eqp(MX.bal); let prog = 0;
  if (MX.play) {
    const want = MA.currentTime + MX.off;
    if (want < 0 || want > bd - 0.15) { if (!MB.paused) MB.pause(); } else { if (MB.paused && !MA.paused) MB.play().catch(() => {}); if (Math.abs(MB.currentTime - want) > 0.45) MB.currentTime = want; }
    if (MA.ended || MA.currentTime >= ad - 0.12) { if (MX.loop) { MA.currentTime = 0; MB.currentTime = Math.max(0, MX.off); MA.play().catch(() => {}); MB.play().catch(() => {}); } else { mxPause(); MA.currentTime = 0; MB.currentTime = 0; } }
    prog = MA.currentTime / ad;
  }
  MA.volume = Math.max(0, Math.min(1, vA)) * Math.max(0.15, volume); MB.volume = Math.max(0, Math.min(1, vB)) * Math.max(0.15, volume);
  $("mx-prog").style.width = prog * 100 + "%";
}
function openMx() { $("mx").hidden = false; MX.on = true; mxUi(); mxSlotUi("a"); mxSlotUi("b"); clearInterval(MX.iv); MX.iv = setInterval(mxTick, 90); }
function closeMx() { mxPause(); MX.on = false; $("mx").hidden = true; clearInterval(MX.iv); }

/* ---------- equalizer: tampilan ---------- */
function eqMark() {
  const cur = JSON.stringify(gains), any = Object.values(PRE).some((v) => JSON.stringify(v) === cur);
  $$("#presets button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.preset === "Custom" ? !any : JSON.stringify(PRE[b.dataset.preset]) === cur));
}


/* ===== Pulau Dinamis: pil kaca di tengah atas; melebar saat lagu berganti, disorot, atau diklik ===== */
let isTimer = 0, isHover = false;
function islandSet(s) { const el = $("island"); if (el.dataset.s !== s) el.dataset.s = s; }
function islandState() {
  if (!nowT && !curSrc) return islandSet("off");
  document.body.classList.toggle("is-play", playing);
  if ($("island").dataset.s === "off") islandSet("min");
}
function islandPeek() { // lebar sebentar saat lagu baru
  islandSet("open"); clearTimeout(isTimer);
  isTimer = setTimeout(() => { if (!isHover) islandSet("min"); }, 3600);
}
(function () {
  const el = $("island");
  el.addEventListener("mouseenter", () => { isHover = true; clearTimeout(isTimer); if (el.dataset.s !== "off") islandSet("open"); });
  el.addEventListener("mouseleave", () => { isHover = false; clearTimeout(isTimer); isTimer = setTimeout(() => islandSet("min"), 900); });
  $("is-open").addEventListener("click", (e) => { e.stopPropagation(); openNP(); });
  el.querySelector(".is-tt").addEventListener("click", () => openNP());
  el.querySelector(".is-body").addEventListener("click", (e) => { if (el.dataset.s === "min" && !e.target.closest("button")) islandSet("open"); });
})();
