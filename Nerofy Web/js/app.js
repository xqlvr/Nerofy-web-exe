"use strict";
/* ============================================================
   Nerofy Web — halaman, navigasi, interaksi
   ============================================================ */
const VERSION = "1.0.0";
const LBL = {};
const greeting = () => { const h = new Date().getHours(); return h < 4 ? "Selamat dini hari" : h < 11 ? "Selamat pagi" : h < 15 ? "Selamat siang" : h < 18 ? "Selamat sore" : "Selamat malam"; };
const sh = (t, extra = "", scr = "") => `<div class="sh"><h2>${t}</h2><span class="ar">${extra ? `<small>${extra}</small>` : ""}${scr ? `<button data-scr="${scr}" data-dir="-1" aria-label="Geser kiri">${ic("chevl")}</button><button data-scr="${scr}" data-dir="1" aria-label="Geser kanan">${ic("chevr")}</button>` : ""}</span></div>`;

/* ---------- potongan HTML ---------- */
function row(t, name, i, o = {}) {
  const num = o.num ?? i + 1;
  return `<div class="tr${t.id === nowId ? " now" : ""}" data-rid="${esc(t.id)}" data-play="${esc(name)}" data-i="${i}" tabindex="0"><span class="n"><span class="nn">${num}</span>${ic("play", "pi")}<span class="eqb"><i></i><i></i><i></i></span></span>${img(t, "art")}<span class="tt"><b>${esc(t.title)}</b><small>${esc(t.artist)}</small></span><span class="al">${esc(t.album || "")}</span><span class="du">${t.fd ? fmt(t.fd) : ""}</span><button class="more" data-more="${esc(name)}" data-i="${i}" aria-label="Opsi lagu">${ic("more")}</button></div>`;
}
function rows(list, name, label) { store.set(name, list); if (label) LBL[name] = label; return list.map((t, i) => row(t, name, i)).join(""); }
function cards(name, list, label) {
  store.set(name, list); if (label) LBL[name] = label;
  return list.map((t, i) => `<button class="cd" data-rid="${esc(t.id)}" data-play="${esc(name)}" data-i="${i}"><span class="im">${img(t, "", mid(t))}<span class="play">${ic("play")}</span></span><b>${esc(t.title)}</b><small>${esc(t.artist)}</small></button>`).join("");
}
function mos(list, cls = "") {
  const l = list.filter(Boolean).slice(0, 4);
  if (!l.length) return `<div class="cov one ${cls}"><img alt="" src="${coverFallback("kosong")}"></div>`;
  if (l.length < 4) return `<div class="cov one ${cls}">${img(l[0], "", big(l[0]))}</div>`;
  return `<div class="cov ${cls}">${l.map((t) => img(t, "", mid(t))).join("")}</div>`;
}
const skel = (n, w, h, round) => `<div class="shelf">${`<div class="sk" style="width:${w}px;height:${h}px${round ? ";border-radius:50%" : ""}"></div>`.repeat(n)}</div>`;

/* ============================================================
   Navigasi (hash): #/home  #/search  #/library  #/settings
   #/playlist/<nama>  #/artist/<nama>  #/genre/<q>/<nama>  #/mood/<id>  #/mix/<n>
   ============================================================ */
const TABS = [["home", "Beranda", "home"], ["search", "Cari", "search"], ["library", "Pustaka", "lib"], ["settings", "Setelan", "tune"]];
let curRoute = "home", detailSeq = 0, navCount = 0;
const enc = encodeURIComponent;
const go = (p) => { location.hash = "#/" + p; };
function setNav(key, plName) {
  $("snav").innerHTML = TABS.slice(0, 3).map(([k, n, i]) => `<button class="nv" data-go="${k}" aria-current="${k === key ? "page" : "false"}">${ic(i)}<span>${n}</span></button>`).join("");
  $("tabbar").innerHTML = TABS.map(([k, n, i]) => `<button data-go="${k}" aria-current="${k === key ? "page" : "false"}">${ic(i)}<span>${n}</span></button>`).join("");
  $$("#splist .sp").forEach((b) => b.setAttribute("aria-current", plName !== undefined && b.dataset.openpl === plName ? "page" : "false"));
}
function renderSide() {
  const names = Object.keys(lists);
  $("splist").innerHTML = `<button class="sp" data-openpl="__fav"><span class="sq hs">${icHeart(true)}</span><span class="t">Disukai</span></button>` +
    names.map((n) => `<button class="sp" data-openpl="${esc(n)}"><span class="sq">${ic("note")}</span><span class="t">${esc(n)}</span></button>`).join("") +
    `<button class="sp" data-newpl="1"><span class="sq">${ic("plus")}</span><span class="t">Playlist baru</span></button>`;
}
function route() {
  const h = location.hash || "#/home"; const [path, qs] = h.split("?");
  const seg = path.replace(/^#\/?/, "").split("/").map((s) => { try { return decodeURIComponent(s); } catch (e) { return s; } });
  const k = seg[0] || "home"; curRoute = k; navCount++; detailSeq++;
  const detail = ["playlist", "artist", "genre", "mood", "mix"].includes(k);
  $("topbar").classList.toggle("canback", detail);
  $("scroll").scrollTop = 0; $("topbar").classList.remove("sc"); $("tb-title").textContent = "";
  const v = $("view"); v.style.animation = "none"; void v.offsetWidth; v.style.animation = "";
  let plName;
  if (k === "search") { setNav("search"); viewSearch(new URLSearchParams(qs || "").get("q") || ""); }
  else if (k === "library") { setNav("library"); viewLibrary(); }
  else if (k === "settings") { setNav("settings"); viewSettings(); }
  else if (k === "playlist") { plName = seg[1]; setNav("library", plName); viewPlaylist(plName); }
  else if (k === "artist") { setNav("home"); viewArtist(seg[1]); }
  else if (k === "genre") { setNav("search"); viewGenre(seg[1], seg[2]); }
  else if (k === "mood") { setNav("home"); viewMood(seg[1]); }
  else if (k === "mix") { setNav("home"); viewMix(+seg[1]); }
  else { curRoute = "home"; setNav("home"); viewHome(); }
}
const goBack = () => { if (navCount > 1 && history.length > 1) history.back(); else go("home"); };
$("scroll").addEventListener("scroll", () => { $("topbar").classList.toggle("sc", $("scroll").scrollTop > 56); }, { passive: true });

/* ============================================================
   Beranda
   ============================================================ */
let CH = [], VL = [], PC = {}, AR = {}, MIX = [], homeLoaded = false, homeChip = "all";
const CHIPS = [["all", "Semua"], ["top", "Top 50"], ["viral", "Viral TikTok"], ["galau", "Galau"], ["dangdut", "Dangdut"], ["indie", "Indie"], ["pop", "Pop"], ["santai", "Santai"], ["nostalgia", "Nostalgia"]];
const MIXC = [["#7b7f98", "#383a4a"], ["#a38078", "#4a3430"], ["#6f8a96", "#2c3d45"]];
const MIXN = ["Pagi cerah", "Sore santai", "Malam panjang"];
function viewHome() {
  $("tb-title").textContent = "Beranda";
  $("view").innerHTML = `<div class="cap" id="greet">${greeting()}</div><h1 class="lt">Beranda</h1>
  <div class="chips" id="chips">${CHIPS.map(([k, n]) => `<button class="chip" data-chip="${k}" aria-pressed="${k === homeChip}">${n}</button>`).join("")}</div>
  <div id="feed">
   <div class="hero" id="hero"><span class="tag">Tangga lagu hari ini</span><h2>Top 50 Indonesia</h2><p>Lagu yang paling banyak diputar sekarang, lengkap dengan lirik yang berjalan.</p><div class="acts"><button class="btn pr" data-hero="0">${ic("play")}Putar</button><button class="btn" data-hero="1">${ic("shuffle")}Acak</button></div><div class="stack" id="stack"></div></div>
   <div id="s-quick"></div><div id="s-mix"></div>
   <div id="s-chart">${sh("Tangga lagu Indonesia")}<div class="pages">${'<div class="sk" style="height:56px;margin:5px 0;border-radius:14px"></div>'.repeat(4)}</div></div>
   <div id="s-viral">${sh("Viral di TikTok", "kurasi")}${skel(6, 188, 238)}</div>
   <div id="s-pl">${sh("Playlist populer")}${skel(4, 214, 214)}</div>
   <div id="s-ar">${sh("Artis Indonesia")}${skel(7, 140, 170, 1)}</div>
   <div id="s-mood"></div>
  </div><div id="mood" hidden></div><p class="m" id="hst" style="margin-top:20px"></p>
  <p class="m" style="margin:34px 0 6px;font-size:12px">Daftar lagu dan sampul: Apple Music Indonesia. Lagu penuh: Audius. Lirik: LRCLIB. Hak cipta milik para artis.</p>`;
  fillQuick(); fillHero(); fillChart(); fillMix(); fillViral(); fillPl(); fillAr(); fillMood();
  if (homeChip !== "all") setChip(homeChip);
  if (!homeLoaded) loadHome();
}
function onHistChanged() { if (curRoute === "home") fillQuick(); }
function fillQuick() {
  const el = $("s-quick"); if (!el) return;
  const h = load("hist", []).filter(okT), l = (h.length ? h : CH).slice(0, 6);
  if (!l.length) { el.innerHTML = ""; return; }
  store.set("quick", l); LBL.quick = h.length ? "Dengarkan lagi" : "Top 50 Indonesia";
  el.innerHTML = sh(h.length ? "Dengarkan lagi" : "Mulai dari sini") + `<div class="quick">${l.map((t, i) => `<button class="qk" data-rid="${esc(t.id)}" data-play="quick" data-i="${i}">${img(t, "", mid(t))}<b>${esc(t.title)}</b></button>`).join("")}</div>`;
}
function fillHero() {
  const hero = $("hero"); if (!hero) return; const l = CH.length ? CH : VL; if (!l.length) return;
  $("stack").innerHTML = l.slice(0, 3).map((t) => `<img alt="" src="${esc(mid(t))}">`).join("");
  hero.style.setProperty("--hb", `url("${mid(l[0])}")`);
  tintOf(l[0]).then((c) => { hero.style.setProperty("--th", c[0]); hero.style.setProperty("--ts", c[1] + "%"); });
}
function fillMix() {
  const el = $("s-mix"); if (!el) return; const src = CH.length >= 12 ? CH : [...CH, ...VL];
  if (src.length < 9) { el.innerHTML = ""; return; }
  MIX = [0, 1, 2].map((k) => src.filter((_, i) => i % 3 === k).slice(0, 14));
  el.innerHTML = sh("Campuran harian", "dari tangga lagu") + `<div class="shelf">${MIX.map((l, k) => { const names = [...new Set(l.map((t) => mainArtist(t.artist)))].slice(0, 3).join(", "); return `<button class="mx" data-mix="${k}" style="background:linear-gradient(135deg,${MIXC[k][0]},${MIXC[k][1]})"><i>Campuran ${k + 1}</i><b>${MIXN[k]}</b><small>${esc(names)}</small>${l.slice(0, 3).map((t) => img(t, "", mid(t))).join("")}</button>`; }).join("")}</div>`;
}
function fillChart() {
  const el = $("s-chart"); if (!el) return; const l = CH.slice(0, 20);
  if (!l.length) { if (homeLoaded) el.innerHTML = ""; return; }
  store.set("chart", CH); LBL.chart = "Top 50 Indonesia";
  el.innerHTML = sh("Tangga lagu Indonesia", "", "pg-chart") + `<div class="pages" id="pg-chart">${l.map((t, i) => row(t, "chart", i)).join("")}</div>`;
}
function fillViral() { const el = $("s-viral"); if (!el) return; if (!VL.length) { if (homeLoaded) el.innerHTML = ""; return; } el.innerHTML = sh("Viral di TikTok", "kurasi", "sh-viral") + `<div class="shelf" id="sh-viral">${cards("viral", VL, "Viral di TikTok")}</div>`; }
function fillPl() {
  const el = $("s-pl"); if (!el) return; const ok = PLS.filter((d) => PC[d.id]?.length);
  if (!ok.length) { if (homeLoaded) el.innerHTML = ""; return; }
  el.innerHTML = sh("Playlist populer", "", "sh-pl") + `<div class="shelf" id="sh-pl">${ok.map((d) => `<button class="pc" style="--pt:${d.c[1]}" data-pd="${d.id}"><div class="mos">${PC[d.id].slice(0, 4).map((t) => img(t, "", mid(t))).join("")}</div><small>${esc(d.tag)}</small><b>${esc(d.name)}</b></button>`).join("")}</div>`;
}
function fillAr() {
  const el = $("s-ar"); if (!el) return; const ok = ARTISTS.filter((n) => AR[n]);
  if (!ok.length) { if (homeLoaded) el.innerHTML = ""; return; }
  el.innerHTML = sh("Artis Indonesia", "", "sh-ar") + `<div class="shelf" id="sh-ar">${ok.map((n) => `<button class="ac" data-artist="${esc(n)}">${img(AR[n], "", mid(AR[n]))}<b>${esc(n)}</b></button>`).join("")}</div>`;
}
function fillMood() {
  const el = $("s-mood"); if (!el) return; const ok = PLS.filter((d) => PC[d.id]?.length);
  el.innerHTML = ok.length ? sh("Pilih suasana") + `<div class="moods">${ok.map((d) => `<button class="mt" data-pd="${d.id}" style="--c1:${d.c[0]};--c2:${d.c[1]}"><span>${esc(d.name)}</span>${img(PC[d.id][0], "", mid(PC[d.id][0]))}</button>`).join("")}</div>` : "";
}
async function loadHome() {
  homeLoaded = true; let any = false;
  const a = loadChart().then((l) => { CH = l; if (l.length) any = true; fillHero(); fillChart(); fillQuick(); fillMix(); }).catch(() => {});
  const b = loadViral().then((l) => { VL = l; if (l.length) any = true; fillViral(); fillHero(); fillMix(); }).catch(() => {});
  const c = pool(PLS.map((d) => async () => { PC[d.id] = await iSearchC(d.terms[0], 8, 12 * H); }), 3).then(() => { fillPl(); fillMood(); });
  const d = pool(ARTISTS.map((n) => async () => { const l = await iSearchC(n, 5, 24 * H), k = norm(n).split(" ")[0]; AR[n] = l.find((x) => norm(x.artist).includes(k)) || null; }), 3).then(fillAr);
  await Promise.all([a, b, c, d]);
  if (!any && !CH.length && !VL.length && $("feed")) { homeLoaded = false; $("hst").innerHTML = `Gagal memuat musik. Periksa koneksi internet. <button class="chip" data-retry="home" style="display:inline-flex;align-items:center">Coba lagi</button>`; $("feed").innerHTML = ""; }
}
async function setChip(k) {
  homeChip = k; $$("[data-chip]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.chip === k));
  const feed = $("feed"), mood = $("mood"); if (!feed) return;
  if (k === "all") { mood.hidden = true; feed.hidden = false; return; }
  const isTop = k === "top", isViral = k === "viral", d = PLS.find((x) => x.id === k);
  const title = isTop ? "Top 50 Indonesia" : isViral ? "Viral di TikTok" : d.name;
  mood.hidden = false; feed.hidden = true;
  mood.innerHTML = sh(title) + '<div class="sk" style="height:64px;margin:8px 0;border-radius:16px"></div>'.repeat(6);
  let l = []; try { l = isTop ? (CH.length ? CH : await loadChart()) : isViral ? (VL.length ? VL : await loadViral()) : await plTracks(d); } catch (e) { /* kosong */ }
  if (homeChip !== k || !$("mood")) return; const name = "mood:" + k;
  mood.innerHTML = sh(title, l.length + " lagu") + (l.length ? `<div class="acts" style="margin-bottom:12px"><button class="btn pr sm" data-pall="${name}">${ic("play")}Putar</button><button class="btn sm" data-pall="${name}" data-shuf="1">${ic("shuffle")}Acak</button></div><div class="list">${rows(l, name, title)}</div>` : '<p class="m">Belum bisa dimuat. Periksa internet lalu coba lagi.</p>');
}

/* ============================================================
   Halaman detail: playlist, artis, genre, suasana, campuran
   ============================================================ */
async function renderDetail(o) {
  const my = ++detailSeq; $("tb-title").textContent = o.title;
  $("view").innerHTML = `<div class="dh"><div class="cov one"><div class="sk" style="grid-column:1/3;border-radius:0;width:100%;height:100%"></div></div><div><div class="cap">${esc(o.kind || "")}</div><h1>${esc(o.title)}</h1><div class="meta">Memuat…</div></div></div>${'<div class="sk" style="height:56px;margin:8px 0;border-radius:16px"></div>'.repeat(5)}`;
  let l = []; try { l = await o.list; } catch (e) { /* kosong */ }
  if (my !== detailSeq) return; o.items = l || []; paintDetail(o);
}
function paintDetail(o) {
  const l = o.own ? getPl(o.plname) : o.items; o.items = l;
  const tot = l.reduce((a, t) => a + (t.fd || 0), 0), mins = Math.round(tot / 60);
  const cov = o.fav ? `<div class="cov one heart">${icHeart(true)}</div>` : mos(l);
  $("view").innerHTML = `<div class="dh">${cov}<div><div class="cap">${esc(o.kind || "")}</div><h1>${esc(o.title)}</h1><div class="meta">${o.sub ? esc(o.sub) + " · " : ""}${l.length} lagu${mins ? " · " + mins + " menit" : ""}</div>
  <div class="acts">${l.length ? `<button class="btn pr" data-pall="${esc(o.name)}">${ic("play")}Putar</button><button class="btn" data-pall="${esc(o.name)}" data-shuf="1">${ic("shuffle")}Acak</button>` : ""}${o.own ? `<button class="ib bubble" data-pmenu="1" aria-label="Opsi playlist">${ic("more")}</button>` : ""}</div></div></div>
  ${l.length ? `<div class="lh"><span>#</span><span></span><span>Judul</span><span class="al">Album</span><span class="du" style="text-align:right">Durasi</span><span></span></div><div class="list">${rows(l, o.name, o.title)}</div>` : `<div class="empty"><b>${o.own ? "Masih kosong" : "Tidak ada lagu"}</b>${o.own ? "Tambahkan lagu lewat tombol ⋯ di lagu mana pun." : "Periksa koneksi internet."}</div>`}`;
  curDetail = o;
}
let curDetail = null;
const viewPlaylist = (n) => renderDetail({ title: plTitle(n), kind: "Playlist", name: "pl:" + n, own: true, plname: n, fav: n === "__fav", list: getPl(n) });
const viewArtist = (n) => renderDetail({ title: n, kind: "Artis", name: "art:" + n, list: artistTracks(n) });
const viewGenre = (q, n) => renderDetail({ title: n || q, kind: "Genre", name: "g:" + q, list: iSearchC(q, 40, 6 * H) });
function viewMix(k) { const l = MIX[k] || []; if (!l.length) return go("home"); renderDetail({ title: "Campuran " + (k + 1), kind: MIXN[k], name: "mix:" + k, list: l }); }
function viewMood(id) {
  const d = PLS.find((x) => x.id === id);
  if (id === "top") return renderDetail({ title: "Top 50 Indonesia", kind: "Tangga lagu", name: "mood:top", list: CH.length ? CH : loadChart() });
  if (id === "viral") return renderDetail({ title: "Viral di TikTok", kind: "Kurasi", name: "mood:viral", list: VL.length ? VL : loadViral() });
  if (!d) return go("home");
  renderDetail({ title: d.name, kind: d.tag, name: "pd:" + d.id, list: plTracks(d) });
}

/* ============================================================
   Cari
   ============================================================ */
let sid = 0, qt, lastQ = "";
function viewSearch(q) {
  $("tb-title").textContent = "Cari";
  $("view").innerHTML = `<h1 class="lt">Cari</h1>
  <label class="sbox pg">${ic("search")}<input type="search" id="q" placeholder="Lagu, artis, atau genre" autocomplete="off" aria-label="Cari lagu" value="${esc(q)}"></label>
  <div class="chips" id="sugs">${["Bernadya", "Tulus", "Hindia", "Mahalini", "Juicy Luicy", "Tiara Andini", "Fourtwnty", "Nadin Amizah"].map((n) => `<button class="chip" data-sug="${n}">${n}</button>`).join("")}</div>
  <p class="m" id="st" style="margin-top:6px;min-height:20px"></p>
  <div id="tiles" class="tiles">${GENRES.map(([n, qq, c]) => `<button class="tile" data-genre="${esc(qq)}" data-gn="${esc(n)}" style="--c1:${c[0]};--c2:${c[1]}">${esc(n)}</button>`).join("")}</div><div id="res" hidden></div>`;
  $("gq").value = q; if (q) doSearch(q); else if (innerWidth > 860 && !$("gq").matches(":focus")) { /* biarkan */ }
}
function onQuery(v, src) {
  if (curRoute !== "search") { lastQ = v; location.hash = "#/search" + (v ? "?q=" + enc(v) : ""); return; }
  const o = $("q"); if (o && src !== o) o.value = v; if (src !== $("gq")) $("gq").value = v;
  clearTimeout(qt); qt = setTimeout(() => doSearch(v), 380);
}
function backToTiles() { sid++; const r = $("res"), t = $("tiles"); if (r) r.hidden = true; if (t) t.hidden = false; const s = $("st"); if (s) s.textContent = ""; }
async function doSearch(q) {
  q = q.trim(); if (!$("res")) return;
  if (q.length < 2) { if (!q) backToTiles(); return; }
  const my = ++sid; $("st").textContent = "Mencari…";
  const jobs = [iSearchC(q, 25, H), aud("/v1/tracks/search", { query: q, limit: 20 }).then((d) => d.map(mapA).filter(Boolean))];
  const rs = await Promise.allSettled(jobs); if (my !== sid || !$("res")) return;
  const a = rs[0].status === "fulfilled" ? rs[0].value : [], seen = new Set(a.map((t) => norm(t.title) + "|" + norm(t.artist).split(" ")[0]));
  const rest = (rs[1].status === "fulfilled" ? rs[1].value : []).filter((t) => { const k = norm(t.title) + "|" + norm(t.artist).split(" ")[0]; if (seen.has(k)) return false; seen.add(k); return true; });
  const l = [...a, ...rest];
  if (!l.length) { $("res").hidden = true; $("tiles").hidden = false; $("st").innerHTML = rs.every((r) => r.status === "rejected") ? `Gagal mencari. Periksa koneksi. <button class="chip" data-retry="s" style="display:inline-flex;align-items:center">Coba lagi</button>` : "Tidak ada hasil untuk “" + esc(q) + "”."; return; }
  $("st").textContent = l.length + " hasil"; $("tiles").hidden = true; $("res").hidden = false;
  $("res").innerHTML = `<div class="list">${rows(l, "res", "Hasil pencarian")}</div>`;
}

/* ============================================================
   Pustaka
   ============================================================ */
let libTab = load("libtab", "pl");
const LT = [["pl", "Playlist"], ["top", "Teratas"], ["hist", "Riwayat"], ["loc", "Di komputer"]];
function viewLibrary() {
  $("tb-title").textContent = "Pustaka";
  $("view").innerHTML = `<div style="display:flex;align-items:flex-end;justify-content:space-between;gap:12px"><h1 class="lt">Pustaka</h1><button class="btn sm" data-newpl="1" style="margin-bottom:6px">${ic("plus")}Playlist baru</button></div><div class="chips" id="lpills"></div><div id="lbody"></div>`;
  renderLibrary();
}
function renderLibrary() {
  const lp = $("lpills"); if (!lp) return;
  lp.innerHTML = LT.map(([k, n]) => `<button class="chip" data-ltab="${k}" aria-pressed="${k === libTab}">${n}</button>`).join("");
  const b = $("lbody");
  if (libTab === "pl") {
    const names = Object.keys(lists);
    b.innerHTML = `<div class="grid"><button class="pcard" data-openpl="__fav"><div class="cov one heart">${icHeart(true)}</div><b>Disukai</b><small>${favs.length} lagu</small></button>` +
      names.map((n) => `<button class="pcard" data-openpl="${esc(n)}">${lists[n].length ? mos(lists[n].filter(okT)) : `<div class="cov one" style="place-items:center;color:var(--mut)">${ic("note")}</div>`}<b>${esc(n)}</b><small>${lists[n].length} lagu</small></button>`).join("") +
      `<button class="pcard" data-newpl="1"><div class="newc">${ic("plus")}</div><b>Playlist baru</b><small>Buat sendiri</small></button></div>`;
  } else if (libTab === "top") {
    const pc = load("plays", {}), l = Object.values(pc).sort((a, b) => b.n - a.n).slice(0, 30).map((x) => x.t).filter(okT);
    const all = Object.values(pc), tot = all.reduce((a, x) => a + x.n, 0), ar = {}; all.forEach((x) => { const k = mainArtist(x.t.artist); ar[k] = (ar[k] || 0) + x.n; });
    const ta = Object.entries(ar).sort((a, b) => b[1] - a[1]);
    b.innerHTML = l.length ? `<div class="rk"><div><b>${tot}</b><small>kali putar</small></div><div><b>${ta.length}</b><small>artis didengar</small></div><div><b>${all.length}</b><small>lagu berbeda</small></div></div><p class="m" style="margin:0 0 14px">Artis teratas: <b style="color:var(--fg)">${ta.slice(0, 3).map((x) => esc(x[0])).join(", ")}</b></p><div class="acts" style="margin-bottom:10px"><button class="btn pr sm" data-pall="top">${ic("play")}Putar</button></div><div class="list">${rows(l, "top", "Teratas")}</div>` : '<div class="empty"><b>Belum ada data</b>Putar beberapa lagu dulu.</div>';
  } else if (libTab === "hist") {
    const h = load("hist", []).filter(okT);
    b.innerHTML = h.length ? `<div class="acts" style="margin-bottom:10px"><button class="btn pr sm" data-pall="hist">${ic("play")}Putar</button></div><div class="list">${rows(h, "hist", "Riwayat")}</div>` : '<div class="empty"><b>Riwayat kosong</b>Belum ada lagu yang diputar.</div>';
  } else {
    b.innerHTML = `<div class="perm"><b style="font-size:18px">Putar musik dari komputer Anda</b><p class="m" style="margin-top:6px">Pilih file atau seluruh folder musik. Bisa juga tarik dan lepas file ke jendela ini. File tetap di komputer Anda dan tidak diunggah ke mana pun.</p><div class="acts"><button class="btn pr" data-pick="files">${ic("note")}Pilih file</button><button class="btn" data-pick="folder">${ic("folder")}Pilih folder</button></div></div>` +
      (LOCAL.length ? `<div class="acts" style="margin:18px 0 10px"><button class="btn pr sm" data-pall="loc">${ic("play")}Putar semua</button><button class="btn sm" data-pall="loc" data-shuf="1">${ic("shuffle")}Acak</button><span class="m">${LOCAL.length} lagu (sampai halaman ditutup)</span></div><div class="list">${rows(LOCAL, "loc", "Di komputer")}</div>` : "");
  }
}
function addFiles(fl, playFirst) {
  const ok = [...fl].filter((f) => f.type.startsWith("audio/") || /\.(mp3|m4a|flac|wav|ogg|opus|aac|wma)$/i.test(f.name));
  if (!ok.length) return snack("Tidak ada file musik yang dikenali");
  const first = LOCAL.length;
  for (const f of ok.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))) {
    const base = f.name.replace(/\.[^.]+$/, "").replace(/_/g, " "), m = base.match(/^(.+?)\s+-\s+(.+)$/);
    LOCAL.push({ id: "L:" + LOCAL.length + ":" + f.name, local: true, title: m ? m[2] : base, artist: m ? m[1] : "Di komputer", album: "", url: URL.createObjectURL(f), fd: 0 });
  }
  snack(ok.length + " lagu ditambahkan");
  if (curRoute === "library" && libTab === "loc") renderLibrary();
  if (playFirst) { store.set("loc", LOCAL); play(LOCAL, first, "Di komputer"); }
}

/* ============================================================
   Pengaturan
   ============================================================ */
const ACC = [["Mawar", "#ef4b5f"], ["Jingga", "#ee8a4a"], ["Langit", "#4f8ff0"], ["Lavender", "#8a78e6"], ["Sage", "#4fae85"], ["Grafit", "#6b6f7a"]];
const row2 = (l, s, ctl) => `<div class="row"><div class="l"><b>${l}</b>${s ? `<small>${s}</small>` : ""}</div>${ctl}</div>`;
function viewSettings() {
  $("tb-title").textContent = "Setelan";
  const th = load("theme", "auto");
  $("view").innerHTML = `<h1 class="lt">Setelan</h1>
  <div class="card"><h3>Tampilan</h3>
   ${row2("Tema", "Otomatis mengikuti sistem.", `<div class="seg" id="themeseg">${[["auto", "Otomatis"], ["light", "Terang"], ["dark", "Gelap"]].map(([k, n]) => `<button data-theme="${k}" aria-pressed="${th === k}">${n}</button>`).join("")}</div>`)}
   ${row2("Warna aksen", "Tombol dan sorotan. Semua warna sengaja lembut, tanpa neon.", `<div class="sw" id="swatches">${ACC.map(([n, c]) => `<button data-accent="${c}" style="--c:${c}" aria-label="${n}" aria-pressed="${load("accent", ACC[0][1]) === c}"></button>`).join("")}</div>`)}
   ${row2("Efek kaca buram", "Matikan jika komputer terasa berat.", `<button class="toggle" id="t-glass" aria-pressed="${load("glass", true)}" aria-label="Efek kaca"></button>`)}
  </div>
  <div class="card"><h3>Pemutar</h3>
   ${row2("Kecepatan putar", "", `<div class="seg" id="spdseg">${[0.75, 1, 1.25, 1.5].map((v) => `<button data-spd="${v}" aria-pressed="${speed === v}">${v}×</button>`).join("")}</div>`)}
   <div class="row" style="display:block"><div class="l"><b>Timer tidur</b><small>Musik berhenti sendiri setelah waktu yang dipilih.</small></div><div class="cw" id="sleep" style="padding-top:12px">${[[0, "Mati"], [15, "15 menit"], [30, "30 menit"], [60, "1 jam"]].map(([v, n]) => `<button data-sleep="${v}" aria-pressed="${v === sleepMin}">${n}</button>`).join("")}</div></div>
   <div class="row" style="display:block"><div class="l"><b>Equalizer</b><small id="eqn"></small></div><div id="eq">${HZ.map((f, i) => `<label><input type="range" min="-10" max="10" step="1" value="${gains[i]}" data-band="${i}" aria-label="${f} Hz">${f > 999 ? f / 1000 + "k" : f}</label>`).join("")}</div><div class="cw" id="presets">${[...Object.keys(PRE), "Custom"].map((n) => `<button data-preset="${n}" aria-pressed="false">${n}</button>`).join("")}</div></div>
  </div>
  <div class="card"><h3>Video lirik</h3>
   ${row2("Watermark", "Teks kecil di bagian bawah video lirik.", `<input class="fld" id="wmt" maxlength="24" placeholder="mis. @namakamu" value="${esc(load("wm", ""))}" aria-label="Teks watermark">`)}
   ${row2("Tampilkan watermark", "", `<button class="toggle" id="t-wm" aria-pressed="${load("wmon", true)}" aria-label="Watermark"></button>`)}
  </div>
  <div class="card"><h3>Mashup</h3>${row2("Gabung dua lagu", "Dua lagu berjalan bersamaan dengan lirik masing-masing.", `<button class="btn sm" data-mx="1">${ic("mash")}Buka mashup</button>`)}</div>
  <div class="card"><h3>Sumber musik</h3>
   ${row2("Audius", "Katalog gratis untuk lagu penuh, dipakai bila judulnya ada di sana. Selain itu diputar pratinjau 30 detik dari Apple Music.", `<button class="btn sm" id="tconn">Tes koneksi</button>`)}
   <p class="m" id="tres" style="padding:0 0 14px"></p>
  </div>
  <div class="card"><h3>Data</h3>
   ${row2("Cadangkan pustaka", "Simpan Disukai, playlist, dan riwayat ke satu file.", `<button class="btn sm" data-bk="export">${ic("dl")}Ekspor</button>`)}
   ${row2("Pulihkan pustaka", "Gabungkan dari file cadangan Nerofy.", `<button class="btn sm" data-bk="import">Impor</button>`)}
   ${row2("Hapus cache", "Menghapus daftar lagu dan lirik yang tersimpan. Pustaka Anda tidak berubah.", `<button class="btn sm" data-bk="cache">Hapus</button>`)}
  </div>
  <div class="card"><h3>Pintasan keyboard</h3>
   <div class="row" style="display:block;line-height:2.1"><small style="display:block;line-height:2.1">
   <kbd>Spasi</kbd> putar/jeda &nbsp; <kbd>←</kbd> <kbd>→</kbd> mundur/maju 5 dtk &nbsp; <kbd>Shift</kbd>+<kbd>←</kbd><kbd>→</kbd> sebelumnya/berikutnya<br>
   <kbd>↑</kbd> <kbd>↓</kbd> volume &nbsp; <kbd>M</kbd> bisukan &nbsp; <kbd>S</kbd> acak &nbsp; <kbd>R</kbd> ulangi<br>
   <kbd>F</kbd> pemutar penuh &nbsp; <kbd>L</kbd> lirik &nbsp; <kbd>Q</kbd> antrean &nbsp; <kbd>V</kbd> video lirik &nbsp; <kbd>/</kbd> cari &nbsp; <kbd>Esc</kbd> tutup</small></div>
  </div>
  <div class="card"><h3>Tentang</h3>${row2("Nerofy Web " + VERSION, "Versi komputer dari aplikasi Android Nerofy 0.13.2. Daftar lagu: Apple Music Indonesia. Lagu penuh: Audius. Lirik: LRCLIB. Hak cipta milik para artis.", "")}
   <div class="row" id="installrow" hidden><div class="l"><b>Pasang sebagai aplikasi</b><small>Jendela sendiri, ikon di taskbar, tombol media keyboard.</small></div><button class="btn pr sm" id="install2">Pasang</button></div></div>`;
  eqMark(); eqNote(); $("installrow").hidden = !deferredInstall;
}
function eqNote() { const n = $("eqn"); if (n) n.textContent = !curSrc ? "Berlaku untuk lagu yang mengizinkan (lagu penuh dari Audius). Putar lagu untuk melihat statusnya." : eqOk && AU === A ? "Aktif untuk lagu ini." : "Tidak tersedia untuk lagu ini: sumbernya tidak mengizinkan pemrosesan audio."; }
async function testConn() { const o = $("tres"); o.textContent = "Menguji…"; const t0 = Date.now(); try { const d = await aud("/v1/tracks/trending", { limit: 3 }); o.textContent = "Terhubung ke " + AH + ", " + d.length + " lagu, " + (Date.now() - t0) + " ms."; } catch (e) { o.textContent = "Gagal: " + (e.message || e); } }
function setTheme(m) { document.documentElement.dataset.theme = m; save("theme", m); $$("[data-theme]").forEach((b) => { if (b.closest("#themeseg")) b.setAttribute("aria-pressed", b.dataset.theme === m); }); }
function setAccent(c) { document.documentElement.style.setProperty("--accent", c); save("accent", c); $$("[data-accent]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.accent === c)); }
function setGlass(on) { document.documentElement.dataset.glass = on ? "on" : "off"; save("glass", on); }
function backup(kind) {
  if (kind === "export") {
    const data = { app: "Nerofy", v: 1, at: new Date().toISOString(), favs, lists, hist: load("hist", []), plays: load("plays", {}) };
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: "application/json" })); a.download = "nerofy-pustaka.json"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); snack("Cadangan disimpan");
  } else if (kind === "import") $("backup").click();
  else if (kind === "cache") { const keep = ["favs", "lists", "hist", "plays", "accent", "theme", "glass", "vol", "eq", "eqc", "lst", "lysz", "lyoff", "vst", "vfont", "wm", "wmon", "libtab"]; for (const k of Object.keys(localStorage)) if (k.startsWith("nf:") && !keep.includes(k.slice(3))) localStorage.removeItem(k); LY.clear(); homeLoaded = false; snack("Cache dihapus"); }
}
$("backup").addEventListener("change", async (e) => {
  const f = e.target.files[0]; if (!f) return;
  try {
    const d = JSON.parse(await f.text()); if (d.app !== "Nerofy") throw Error("bukan cadangan Nerofy");
    const have = new Set(favs.map((x) => x.id)); (d.favs || []).filter(okT).forEach((t) => { if (!have.has(t.id)) favs.push(t); });
    for (const [n, l] of Object.entries(d.lists || {})) { const cur = lists[n] || (lists[n] = []), s = new Set(cur.map((x) => x.id)); l.filter(okT).forEach((t) => { if (!s.has(t.id)) cur.push(t); }); }
    if (d.hist) save("hist", [...load("hist", []), ...d.hist].slice(0, 40)); persist(); renderSide(); snack("Pustaka dipulihkan");
  } catch (x) { snack("File cadangan tidak valid"); }
  e.target.value = "";
});

/* ============================================================
   Lembar, menu, dialog
   ============================================================ */
let sheetOpen = false, nameCb = null, target = null, targetName = "";
function openSheet(html) { $("sbody").innerHTML = html; $("veil").classList.add("on"); $("sheet").classList.add("on"); sheetOpen = true; }
function closeSheet() { $("veil").classList.remove("on"); $("sheet").classList.remove("on"); sheetOpen = false; }
const opt = (attr, icon, text, cls = "") => `<button class="opt ${cls}" ${attr}>${ic(icon)}${text}</button>`;
function closePop() { $("pop").hidden = true; }
function openPop(html, x, y) {
  const p = $("pop"); p.innerHTML = html; p.hidden = false; p.style.left = "0px"; p.style.top = "0px";
  const w = p.offsetWidth, h = p.offsetHeight; p.style.left = Math.max(8, Math.min(x, innerWidth - w - 8)) + "px"; p.style.top = Math.max(8, Math.min(y, innerHeight - h - 8)) + "px";
}
function more(t, name, x, y) {
  target = t; targetName = name;
  const items = (t.local ? "" : opt("data-sfav", "heart", isFav(t) ? "Hapus dari Disukai" : "Sukai") + opt("data-sadd", "plus", "Tambah ke playlist…")) + opt("data-snext", "queue", "Putar berikutnya") + opt("data-squeue", "plus", "Tambahkan ke antrean") +
    (t.local ? "" : opt("data-sart", "user", "Lihat artis") + opt("data-sshare", "share", t.link ? "Salin tautan" : "Salin judul") + (t.link && /^https:/.test(t.link) ? `<a class="opt" href="${esc(t.link)}" target="_blank" rel="noopener noreferrer">${ic("note")}Buka di Apple Music</a>` : "")) +
    (name.startsWith("pl:") ? opt("data-srm", "trash", "Keluarkan dari playlist ini", "red") : "");
  if (innerWidth <= 860) openSheet(`<div class="sheet-tr">${img(t, "art")}<span class="tt"><b>${esc(t.title)}</b><small>${esc(t.artist)}</small></span></div>` + items);
  else openPop(items, x, y);
}
function addTo() { closePop(); openSheet("<h3>Tambah ke playlist</h3>" + opt('data-to="__fav"', "heart", "Disukai") + Object.keys(lists).map((n) => opt(`data-to="${esc(n)}"`, "note", esc(n))).join("") + opt("data-snew", "plus", "Playlist baru")); }
function askName(title, def, cb) {
  nameCb = cb; openSheet(`<h3>${esc(title)}</h3><input class="fld" id="sname" type="text" maxlength="40" value="${esc(def || "")}" placeholder="Nama playlist" aria-label="Nama playlist"><button class="btn pr" data-sok="1" style="width:100%">Simpan</button>`);
  setTimeout(() => { const i = $("sname"); if (i) { i.focus(); i.select(); } }, 300);
}
function addToList(n, t) { const l = n === "__fav" ? favs : lists[n]; if (!l) return; if (!l.some((x) => x.id === t.id)) l.push(slim(t)); persist(); snack("Ditambahkan ke " + plTitle(n)); }
function newPlaylist(then) {
  askName("Playlist baru", "", (n) => {
    n = n.trim(); if (!n || n === "__fav" || n === "Disukai") return snack("Nama tidak valid"); if (Object.hasOwn(lists, n)) return snack("Nama sudah dipakai");
    lists[n] = []; persist(); closeSheet(); renderSide(); then && then(n); if (curRoute === "library") renderLibrary();
  });
}
function toggleFav(t) {
  if (!t || t.local) return; favs = isFav(t) ? favs.filter((f) => f.id !== t.id) : [...favs, slim(t)]; persist(); heart(); renderSide();
  if (curRoute === "library" && libTab === "pl") renderLibrary(); if (curRoute === "playlist" && curDetail && curDetail.own) paintDetail(curDetail);
}
function exportList(n, type) {
  const l = getPl(n).filter(okT); if (!l.length) return snack("Playlist masih kosong");
  const line = (t) => t.link || t.url || t.artist + " - " + t.title, q = (v) => '"' + String(v).replace(/^[=+\-@]/, "'$&").replace(/"/g, '""') + '"';
  const text = type === "m3u" ? "#EXTM3U\n" + l.map((t) => `#EXTINF:-1,${t.artist} - ${t.title}\n${line(t)}`).join("\n") : "Judul,Artis,Sumber\n" + l.map((t) => [t.title, t.artist, line(t)].map(q).join(",")).join("\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text])); a.download = (plTitle(n).replace(/[^\w ]+/g, "") || "playlist") + "." + type; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
function playList(name, i, shuf) {
  const l = store.get(name); if (!l || !l.length) return;
  if (shuf !== undefined) { shuffle = !!shuf; save("shuf", shuffle); setModes(); }
  play(l, shuf && i === 0 ? Math.floor(Math.random() * l.length) : i, LBL[name] || "Nerofy");
}
function jumpTo(name, i) {
  const l = store.get(name); if (!l || !l[i]) return;
  if (name === "queue") { play(queue, i, ctxLabel); return; }
  playList(name, i, false);
}
const mainArtistOf = (t) => mainArtist(t.artist);

/* mashup: pemilih lagu */
function mxPicker() {
  openSheet(`<h3>Pilih lagu ${MX.slot.toUpperCase()}</h3><input class="fld" id="mxq" type="search" placeholder="Cari lagu atau artis" aria-label="Cari lagu" autocomplete="off"><div id="mxres" style="max-height:50vh;overflow-y:auto"></div>`);
  const hist = load("hist", []).filter(okT).slice(0, 8); MX.res = hist;
  $("mxres").innerHTML = hist.length ? `<div class="cap" style="padding:2px 6px 6px">Terakhir diputar</div>` + hist.map((t, i) => mxRow(t, i)).join("") : "";
  setTimeout(() => { const q = $("mxq"); if (q) q.focus(); }, 300);
}
const mxRow = (t, i) => `<button class="opt" data-mxp="${i}" style="height:58px">${img(t, "art")}<span class="tt" style="flex:1"><b>${esc(t.title)}</b><small>${esc(t.artist)}</small></span></button>`;
let mxQt;
document.addEventListener("input", (e) => {
  if (e.target.id !== "mxq") return; clearTimeout(mxQt); const v = e.target.value.trim(); if (v.length < 2) return;
  mxQt = setTimeout(async () => { let l = []; try { l = await iSearchC(v, 12); } catch (x) { /* vazio */ } MX.res = l; const r = $("mxres"); if (r) r.innerHTML = l.length ? l.map(mxRow).join("") : '<p class="m" style="padding:10px">Tidak ada hasil.</p>'; }, 350);
});

/* ============================================================
   Event
   ============================================================ */
document.addEventListener("click", (e) => {
  const b = e.target.closest("button, [data-play], a.opt"); if (!b) { if (!e.target.closest("#pop")) closePop(); return; }
  if (b.tagName === "BUTTON" && e.detail > 0) setTimeout(() => b.blur(), 0);
  const d = b.dataset, id = b.id;
  if (!b.closest("#pop") && !d.more) closePop();
  if (d.more !== undefined) { e.stopPropagation(); const t = (store.get(d.more) || [])[+d.i]; if (t) { const r = b.getBoundingClientRect(); more(t, d.more, r.left - 190, r.bottom + 4); } return; }
  if (b.tagName === "A") { closePop(); closeSheet(); return; }
  if (d.go) { go(d.go); }
  else if (d.chip) setChip(d.chip);
  else if (d.hero !== undefined) playList(CH.length ? "chart" : "viral", 0, d.hero === "1");
  else if (d.play !== undefined) jumpTo(d.play, +d.i);
  else if (d.pall) playList(d.pall, 0, d.shuf === "1");
  else if (d.scr) { const s = $(d.scr); if (s) s.scrollBy({ left: +d.dir * s.clientWidth * 0.8 }); }
  else if (d.pd) go("mood/" + enc(d.pd));
  else if (d.artist) go("artist/" + enc(d.artist));
  else if (d.mix !== undefined) go("mix/" + d.mix);
  else if (d.genre) go("genre/" + enc(d.genre) + "/" + enc(d.gn));
  else if (d.sug) onQuery(d.sug);
  else if (d.openpl) go("playlist/" + enc(d.openpl));
  else if (d.newpl !== undefined) newPlaylist();
  else if (d.ltab) { libTab = d.ltab; save("libtab", libTab); renderLibrary(); }
  else if (d.pick) $(d.pick === "folder" ? "folder" : "files").click();
  else if (d.retry) { d.retry === "home" ? (viewHome(), 0) : doSearch(($("q") || $("gq")).value); }
  else if (d.sfav !== undefined) { toggleFav(target); closePop(); closeSheet(); }
  else if (d.sadd !== undefined) addTo();
  else if (d.snext !== undefined) { closePop(); closeSheet(); if (!queue.length) play([target], 0, "Nerofy"); else { queue.splice(at + 1, 0, target); renderNpQueueIfOpen(); snack("Diputar berikutnya"); } }
  else if (d.squeue !== undefined) { closePop(); closeSheet(); if (!queue.length) play([target], 0, "Nerofy"); else { queue.push(target); renderNpQueueIfOpen(); snack("Ditambahkan ke antrean"); } }
  else if (d.sart !== undefined) { closePop(); closeSheet(); go("artist/" + enc(mainArtistOf(target))); }
  else if (d.sshare !== undefined) { closePop(); closeSheet(); const t = target; navigator.clipboard && navigator.clipboard.writeText(t.title + " - " + t.artist + (t.link ? "\n" + t.link : "")).then(() => snack("Disalin")).catch(() => snack("Tidak bisa menyalin")); }
  else if (d.srm !== undefined) { const n = targetName.slice(3), l = n === "__fav" ? favs : lists[n]; if (l) { const k = l.findIndex((x) => x.id === target.id); if (k >= 0) l.splice(k, 1); persist(); } closePop(); closeSheet(); if (curDetail) paintDetail(curDetail); heart(); renderSide(); }
  else if (d.to) { addToList(d.to, target); closeSheet(); if (curDetail && curDetail.own) paintDetail(curDetail); renderSide(); if (curRoute === "library") renderLibrary(); }
  else if (d.snew !== undefined) newPlaylist((n) => addToList(n, target));
  else if (d.sok !== undefined) nameCb && nameCb($("sname").value);
  else if (d.pmenu !== undefined) { const n = curDetail.plname; openSheet(`<h3>${esc(plTitle(n))}</h3>` + opt(`data-exp="m3u" data-n="${esc(n)}"`, "dl", "Ekspor M3U") + opt(`data-exp="csv" data-n="${esc(n)}"`, "dl", "Ekspor CSV") + (n === "__fav" ? "" : opt(`data-ren="${esc(n)}"`, "edit", "Ubah nama") + opt(`data-del="${esc(n)}"`, "trash", "Hapus playlist", "red"))); }
  else if (d.exp) { exportList(d.n, d.exp); closeSheet(); }
  else if (d.ren) { const old = d.ren; askName("Ubah nama", old, (v) => { v = v.trim(); if (!v || v === old) return closeSheet(); if (v === "Disukai" || v === "__fav" || Object.hasOwn(lists, v)) return snack("Nama tidak valid atau sudah dipakai"); const nl = {}; for (const k of Object.keys(lists)) nl[k === old ? v : k] = lists[k]; lists = nl; persist(); closeSheet(); renderSide(); location.hash = "#/playlist/" + enc(v); }); }
  else if (d.del) { delete lists[d.del]; persist(); closeSheet(); renderSide(); go("library"); }
  else if (d.step) step(+d.step);
  else if (d.nptab) setNpTab(d.nptab);
  else if (d.lt) lyTool(d.lt);
  else if (d.theme) setTheme(d.theme);
  else if (d.accent) setAccent(d.accent);
  else if (d.spd) { setSpeed(+d.spd); $$("#spdseg button").forEach((x) => x.setAttribute("aria-pressed", x === b)); }
  else if (d.sleep !== undefined) setSleep(+d.sleep);
  else if (d.preset) { gains = [...(d.preset === "Custom" ? load("eqc", [0, 0, 0, 0, 0]) : PRE[d.preset])]; $$("#eq input").forEach((x, i) => (x.value = gains[i])); applyEq(); }
  else if (d.bk) backup(d.bk);
  else if (d.mx !== undefined) openMx();
  else if (d.mxs) { MX.slot = d.mxs; mxPicker(); }
  else if (d.mxp !== undefined) { const t = MX.res[+d.mxp]; closeSheet(); if (t) mxSet(MX.slot, t); }
  else if (id === "d-play" || id === "np-play" || id === "v-play") { if (!curSrc && queue.length) play(queue, Math.max(0, at), ctxLabel); else toggle(); }
  else if (id === "d-open" || id === "d-exp") openNP();
  else if (id === "np-close") closeNP();
  else if (id === "d-fav" || id === "np-fav") toggleFav(queue[at]);
  else if (id === "d-shuf" || id === "np-shuf") { shuffle = !shuffle; save("shuf", shuffle); setModes(); }
  else if (id === "d-rep" || id === "np-rep") { repeat = (repeat + 1) % 3; save("rep", repeat); setModes(); }
  else if (id === "d-lyr") { openNP(); setNpTab("lyrics"); }
  else if (id === "d-q") { openNP(); setNpTab("queue"); }
  else if (id === "d-vol-ic") toggleMute();
  else if (id === "np-more") { if (queue[at]) { const r = b.getBoundingClientRect(); more(queue[at], "player", r.left - 190, r.bottom + 6); } }
  else if (id === "tb-back") goBack();
  else if (id === "tb-install" || id === "install2") installApp();
  else if (id === "v-back") setNpTab("lyrics");
  else if (id === "v-scene") vCycleScene();
  else if (id === "v-font") vCycleFont();
  else if (id === "mx-close") closeMx();
  else if (id === "mx-play") mxToggle();
  else if (id === "mx-loop") { MX.loop = !MX.loop; mxUi(); }
  else if (id === "tconn") testConn();
  else if (id === "t-glass") { const on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", on); setGlass(on); }
  else if (id === "t-wm") { const on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", on); save("wmon", on); vWm(); }
}, true);

/* baris lagu: klik-kanan = menu, Enter = putar */
document.addEventListener("contextmenu", (e) => {
  const r = e.target.closest(".tr[data-play]"); if (!r) return; e.preventDefault();
  const t = (store.get(r.dataset.play) || [])[+r.dataset.i]; if (t) more(t, r.dataset.play, e.clientX, e.clientY);
});
document.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.classList && e.target.classList.contains("tr")) { const r = e.target; jumpTo(r.dataset.play, +r.dataset.i); } });
$("lyrics").addEventListener("click", (e) => { const p = e.target.closest("[data-ly]"); if (!p || !lrc[+p.dataset.ly]) return; if (lyPrev()) lySync(+p.dataset.ly); else seekTo(lrc[+p.dataset.ly][0] - lyOff()); });
$("veil").addEventListener("click", closeSheet);
$("vid").addEventListener("click", (e) => { if (e.target.closest("button")) return vShowUi(); if ($("vid").classList.contains("clean")) vShowUi(); else { clearTimeout(vIdle); $("vid").classList.add("clean"); } });
$("vid").addEventListener("mousemove", () => { if ($("vid").classList.contains("clean")) vShowUi(); });
document.addEventListener("input", (e) => {
  const t = e.target;
  if (t.id === "d-range" || t.id === "np-range") { seeking = true; const f = t.value / 1000; for (const id of ["d-range", "np-range"]) { $(id).value = t.value; $(id).style.setProperty("--p", f * 100 + "%"); } $("d-cur").textContent = $("np-cur").textContent = fmt(f * curDur); }
  else if (t.id === "d-vol" || t.id === "np-vol") setVolume(t.value / 100);
  else if (t.id === "mx-bal") MX.bal = t.value / 100;
  else if (t.id === "mx-off") { MX.off = +t.value; $("mx-offv").textContent = (MX.off > 0 ? "+" : "") + MX.off + " dtk"; }
  else if (t.id === "gq") onQuery(t.value, t);
  else if (t.id === "q") onQuery(t.value, t);
  else if (t.id === "wmt") { save("wm", t.value.trim()); vWm(); }
  else if (t.dataset && t.dataset.band !== undefined) { gains[+t.dataset.band] = +t.value; save("eqc", gains); applyEq(); }
  if (t.classList && t.classList.contains("rng")) t.style.setProperty("--p", ((t.value - t.min) / (t.max - t.min)) * 100 + "%");
});
document.addEventListener("change", (e) => {
  const t = e.target;
  if (t.id === "d-range" || t.id === "np-range") { seeking = false; seekTo((t.value / 1000) * curDur); }
  else if (t.id === "files" || t.id === "folder") { addFiles(t.files, curRoute !== "library"); t.value = ""; }
});
$("gq").addEventListener("keydown", (e) => { if (e.key === "Enter") { clearTimeout(qt); doSearch($("gq").value); } });

/* tarik dan lepas file musik */
let dragN = 0;
window.addEventListener("dragenter", (e) => { if ([...(e.dataTransfer?.types || [])].includes("Files")) { dragN++; $("drop").hidden = false; } });
window.addEventListener("dragleave", () => { dragN = Math.max(0, dragN - 1); if (!dragN) $("drop").hidden = true; });
window.addEventListener("dragover", (e) => { if ([...(e.dataTransfer?.types || [])].includes("Files")) e.preventDefault(); });
window.addEventListener("drop", (e) => { e.preventDefault(); dragN = 0; $("drop").hidden = true; if (e.dataTransfer?.files?.length) addFiles(e.dataTransfer.files, true); });

/* pintasan keyboard */
document.addEventListener("keydown", (e) => {
  const tg = e.target, typing = tg && (tg.tagName === "INPUT" && !["range", "checkbox"].includes(tg.type) || tg.tagName === "TEXTAREA" || tg.tagName === "SELECT");
  if (e.key === "Escape") {
    if (!$("pop").hidden) closePop(); else if (sheetOpen) closeSheet(); else if (MX.on) closeMx(); else if (vOn()) setNpTab("lyrics"); else if (npOpen()) closeNP(); else if (typing) tg.blur();
    return;
  }
  if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key;
  if (k === "/") { e.preventDefault(); $("gq").focus(); if (innerWidth <= 860) { go("search"); setTimeout(() => $("q") && $("q").focus(), 120); } }
  else if (k === " ") { e.preventDefault(); if (!curSrc && queue.length) play(queue, Math.max(0, at), ctxLabel); else toggle(); }
  else if (k === "ArrowRight") { e.preventDefault(); e.shiftKey ? step(1) : seekTo(AU.currentTime + 5); }
  else if (k === "ArrowLeft") { e.preventDefault(); e.shiftKey ? step(-1) : seekTo(AU.currentTime - 5); }
  else if (k === "ArrowUp") { e.preventDefault(); setVolume(volume + 0.05); }
  else if (k === "ArrowDown") { e.preventDefault(); setVolume(volume - 0.05); }
  else if (k === "m" || k === "M") toggleMute();
  else if (k === "s" || k === "S") { shuffle = !shuffle; save("shuf", shuffle); setModes(); snack(shuffle ? "Acak aktif" : "Acak mati"); }
  else if (k === "r" || k === "R") { repeat = (repeat + 1) % 3; save("rep", repeat); setModes(); snack(["Ulangi mati", "Ulangi semua", "Ulangi satu lagu"][repeat]); }
  else if ((k === "f" || k === "F") && queue.length) npOpen() ? closeNP() : openNP();
  else if ((k === "l" || k === "L") && queue.length) { openNP(); setNpTab("lyrics"); }
  else if ((k === "q" || k === "Q") && queue.length) { openNP(); setNpTab("queue"); }
  else if ((k === "v" || k === "V") && queue.length) { openNP(); setNpTab("video"); }
});
$("np-tabs").dataset.tab = "lyrics";

/* ---------- pasang sebagai aplikasi (PWA) ---------- */
let deferredInstall = null;
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferredInstall = e; $("tb-install").hidden = false; const r = $("installrow"); if (r) r.hidden = false; });
window.addEventListener("appinstalled", () => { deferredInstall = null; $("tb-install").hidden = true; const r = $("installrow"); if (r) r.hidden = true; snack("Nerofy terpasang"); });
async function installApp() { if (!deferredInstall) return snack("Gunakan menu browser: Pasang Nerofy"); deferredInstall.prompt(); await deferredInstall.userChoice.catch(() => {}); deferredInstall = null; $("tb-install").hidden = true; }
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) navigator.serviceWorker.register("sw.js").catch(() => {});

/* ============================================================
   Mulai
   ============================================================ */
function hydrate() { $$("[data-ic]").forEach((e) => { if (!e.dataset.done) { e.innerHTML = ic(e.dataset.ic); e.dataset.done = 1; } }); }
(function init() {
  document.body.classList.add("dsk");
  document.documentElement.dataset.theme = load("theme", "auto"); document.documentElement.dataset.glass = load("glass", true) ? "on" : "off";
  document.documentElement.style.setProperty("--accent", load("accent", ACC[0][1]));
  $("verlabel").textContent = "Web " + VERSION + " · dari 0.13.2";
  hydrate(); setModes(); setVolume(volume, true); state(); renderSide(); lyStyle(false); $("lyrics").style.setProperty("--ls", lySize);
  $("dock").hidden = true; document.body.classList.add("nodock");
  $("np-tabs").dataset.tab = "lyrics"; setNpTab("lyrics");
  $("d-range").style.setProperty("--p", "0%");
  window.addEventListener("hashchange", route); route();
  if (matchMedia("(display-mode: standalone)").matches) $("tb-install").hidden = true;
})();
