"use strict";
/* ============================================================
   Nerofy Web — lapisan data
   Sumber: Apple Music/iTunes (daftar, sampul HD, pratinjau), Audius (lagu penuh),
   LRCLIB (lirik). Semua tanpa kunci API.
   ============================================================ */
const $ = (id) => document.getElementById(id);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const APP = "Nerofy";
const H = 36e5;

const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem("nf:" + k)); return v ?? d; } catch (e) { return d; } };
const save = (k, v) => { try { localStorage.setItem("nf:" + k, JSON.stringify(v)); } catch (e) { /* penyimpanan penuh / diblokir */ } };
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const fmt = (s) => (isFinite(s) && s > 0 ? Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") : "0:00");
const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\(.*?\)|\[.*?\]/g, " ").replace(/[^a-z0-9]+/g, " ").trim();
const cleanTitle = (s) => String(s || "").replace(/\s*[\(\[].*?[\)\]]/g, "").replace(/\s+-\s+(single|ep|from|feat|remaster|live).*$/i, "").trim();
const mainArtist = (s) => String(s || "").split(/,|&| feat\.?| ft\.?| x /i)[0].trim();

const fetchT = (u, ms = 8000, o = {}) => {
  const c = new AbortController(), t = setTimeout(() => c.abort(), ms);
  return fetch(u, { ...o, signal: c.signal }).finally(() => clearTimeout(t));
};

/* JSONP cadangan untuk iTunes bila browser/jaringan memblokir CORS */
function jsonp(url, ms = 9000) {
  return new Promise((res, rej) => {
    const cb = "nfjp" + Math.random().toString(36).slice(2), s = document.createElement("script");
    const done = () => { clearTimeout(t); delete window[cb]; s.remove(); };
    const t = setTimeout(() => { done(); rej(Error("timeout")); }, ms);
    window[cb] = (j) => { done(); res(j); };
    s.onerror = () => { done(); rej(Error("jsonp")); };
    s.src = url + (url.includes("?") ? "&" : "?") + "callback=" + cb;
    document.head.appendChild(s);
  });
}
async function jget(u, ms = 9000) {
  try {
    const r = await fetchT(u, ms);
    if (!r.ok) throw Error("HTTP " + r.status);
    return await r.json();
  } catch (e) {
    if (/^https:\/\/itunes\.apple\.com\//.test(u)) return jsonp(u, ms);
    throw e;
  }
}

/* cache sederhana di localStorage */
const cache = {
  get(k, ttl) { const o = load("c:" + k, null); return o && Date.now() - o.t < ttl ? o.v : null; },
  stale(k) { const o = load("c:" + k, null); return o ? o.v : null; },
  set(k, v) { save("c:" + k, { t: Date.now(), v }); },
};
async function pool(fns, n = 5) {
  const out = new Array(fns.length); let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, fns.length) }, async () => {
    while (i < fns.length) { const k = i++; try { out[k] = await fns[k](); } catch (e) { out[k] = null; } }
  }));
  return out;
}

/* ---------- sampul cadangan (SVG, warna lembut, tanpa neon) ---------- */
function coverFallback(key) {
  let h = 2166136261;
  for (const c of String(key)) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b) >>> 0; h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35) >>> 0; h = (h ^ h >>> 16) >>> 0;
  const C = [["#3a3f5c", "#d9c7a3", "#8d9bd1"], ["#4a3340", "#e4b5b0", "#c9b3d9"], ["#2f4452", "#a9cfc7", "#e1cfa3"], ["#43384f", "#c9b8e3", "#e5b8a3"], ["#35463d", "#b9d6bd", "#e1d3a8"], ["#4b3a3a", "#e6c7a0", "#d9a5ad"]][h % 6];
  const n = (h >>> 8) % 3, x = 30 + (h >>> 12) % 40;
  const s = n === 0 ? `<circle cx="${x}" cy="44" r="27" fill="${C[1]}"/><path d="M0 66Q30 52 55 68T100 62V100H0Z" fill="${C[2]}" opacity=".85"/>`
    : n === 1 ? [38, 29, 20, 11].map((r, i) => `<circle cx="50" cy="50" r="${r}" fill="${i % 2 ? C[0] : C[1]}"/>`).join("") + `<circle cx="50" cy="50" r="4" fill="${C[2]}"/>`
    : [0, 1, 2, 3, 4, 5, 6].map((i) => { const v = 18 + ((h >>> (i * 3)) % 48); return `<rect x="${14 + i * 11}" y="${50 - v / 2}" width="7" height="${v}" rx="3.5" fill="${i % 2 ? C[2] : C[1]}"/>`; }).join("");
  return "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="600" height="600"><rect width="100" height="100" fill="${C[0]}"/>${s}</svg>`);
}

/* ---------- Apple Music / iTunes ---------- */
const IT = "https://itunes.apple.com";
const artU = (u, s) => (u ? u.replace(/\/\d+x\d+(bb)?\.(jpg|png|webp)(?=$|\?)/, `/${s}x${s}bb.jpg`) : "");
function mapI(r) {
  if (!r || !r.trackId || !r.previewUrl || !r.trackName) return null;
  return {
    id: "I:" + r.trackId, src: "itunes", title: r.trackName, artist: r.artistName || "", album: r.collectionName || "",
    img: artU(r.artworkUrl100, 1200), md: artU(r.artworkUrl100, 600), th: artU(r.artworkUrl100, 300), url: r.previewUrl, prev: true,
    fd: r.trackTimeMillis ? Math.round(r.trackTimeMillis / 1000) : 0, link: r.trackViewUrl || "",
  };
}
async function iSearch(term, limit = 10) {
  const j = await jget(`${IT}/search?term=${encodeURIComponent(term)}&country=id&media=music&entity=song&limit=${limit}`);
  return (j.results || []).map(mapI).filter(Boolean);
}
async function iSearchC(term, limit, ttl = 6 * H) {
  const k = "s:" + limit + ":" + term, c = cache.get(k, ttl);
  if (c) return c;
  try { const l = await iSearch(term, limit); if (l.length) cache.set(k, l); return l; }
  catch (e) { const s = cache.stale(k); if (s) return s; throw e; }
}
async function loadChart() {
  const k = "chart", c = cache.get(k, 3 * H);
  if (c) return c;
  try {
    const j = await jget("https://rss.applemarketingtools.com/api/v2/id/music/most-played/50/songs.json");
    const ids = (j.feed?.results || []).map((r) => r.id).filter(Boolean), jobs = [];
    for (let i = 0; i < ids.length; i += 25) { const part = ids.slice(i, i + 25); jobs.push(() => jget(`${IT}/lookup?id=${part.join(",")}&country=id&entity=song`)); }
    const rs = await pool(jobs, 2), by = new Map();
    rs.forEach((r) => (r?.results || []).forEach((x) => { const m = mapI(x); if (m) by.set(String(x.trackId), m); }));
    const list = ids.map((id) => by.get(String(id))).filter(Boolean);
    if (list.length >= 8) { cache.set(k, list); return list; }
  } catch (e) { /* lanjut ke cadangan */ }
  return cache.stale(k) || [];
}

/* ---------- kurasi ---------- */
const VIRAL = [["Sial", "Mahalini"], ["Komang", "Raim Laode"], ["Tak Ingin Usai", "Keisya Levronka"], ["Hati-Hati di Jalan", "Tulus"], ["Satu Bulan", "Bernadya"], ["Terlintas", "Bernadya"], ["Lathi", "Weird Genius"], ["Ojo Dibandingke", "Farel Prayoga"], ["Mangu", "Fourtwnty"], ["Rumah ke Rumah", "Hindia"], ["Evakuasi", "Hindia"], ["Bertaut", "Nadin Amizah"], ["Tak Segampang Itu", "Anggi Marito"], ["Garam dan Madu", "Tenxi"], ["Nina", "Feast"], ["Cincin", "Hindia"], ["Sedia Aku Sebelum Hujan", "Idgitaf"], ["Rungkad", "Happy Asmara"], ["Lagi Syantik", "Siti Badriah"], ["Sampai Jadi Debu", "Banda Neira"], ["Sadis", "Afgan"], ["Bunga Terakhir", "Afgan"]];
async function resolveSeed([t, a]) {
  const l = await iSearchC(t + " " + a, 6, 24 * H), k = norm(a).split(" ")[0], nt = norm(t).slice(0, 6);
  return l.find((x) => norm(x.artist).includes(k) && norm(x.title).includes(nt)) || null;
}
async function loadViral() {
  const k = "viral", c = cache.get(k, 12 * H);
  if (c) return c;
  const rs = await pool(VIRAL.map((s) => () => resolveSeed(s)), 5), list = [], seen = new Set();
  rs.forEach((x) => { if (x && !seen.has(x.id)) { seen.add(x.id); list.push(x); } });
  if (list.length) cache.set(k, list);
  return list.length ? list : (cache.stale(k) || []);
}
const PLS = [
  { id: "galau", name: "Galau Tengah Malam", tag: "Mood", c: ["#5b5f8a", "#2b2d45"], terms: ["Bernadya", "Juicy Luicy", "Tulus", "Nadin Amizah", "Mahalini", "Anggi Marito"] },
  { id: "dangdut", name: "Dangdut dan Koplo Hits", tag: "Joget", c: ["#b5726f", "#5a2f33"], terms: ["Happy Asmara", "Denny Caknan", "Guyon Waton", "Farel Prayoga", "Nella Kharisma", "Via Vallen"] },
  { id: "indie", name: "Indie Senja", tag: "Indie", c: ["#b59a6a", "#5a4524"], terms: ["Fourtwnty", "Pamungkas", "Sal Priadi", "Feast", "Hindia", "Reality Club"] },
  { id: "pop", name: "Pop Anak Muda", tag: "Pop", c: ["#6a9db5", "#24485a"], terms: ["Tiara Andini", "Lyodra", "Isyana Sarasvati", "Raisa", "Afgan", "Rizky Febian"] },
  { id: "santai", name: "Santai dan Akustik", tag: "Chill", c: ["#6fa58f", "#264a3d"], terms: ["Hanin Dhiya", "Yura Yunita", "Ardhito Pramono", "Andmesh", "Maudy Ayunda", "Kunto Aji"] },
  { id: "nostalgia", name: "Nostalgia 2000-an", tag: "Throwback", c: ["#9a82b5", "#3e2f58"], terms: ["Sheila on 7", "Dewa 19", "Peterpan", "Noah", "Padi", "Ungu"] },
];
const ARTISTS = ["Tulus", "Mahalini", "Hindia", "Bernadya", "Tiara Andini", "Lyodra", "Juicy Luicy", "Raisa", "Afgan", "Denny Caknan", "Fourtwnty", "Nadin Amizah"];
const GENRES = [["Pop Indonesia", "pop indonesia", ["#8d83c9", "#4c4380"]], ["Dangdut", "dangdut", ["#c9828f", "#7a3f4f"]], ["DJ Koplo", "dj koplo", ["#d49a6a", "#7a4a24"]], ["Indie", "indie indonesia", ["#6aa9b5", "#2a5560"]], ["Rock Lokal", "rock indonesia", ["#c9786f", "#6e2f28"]], ["Hip-hop ID", "hip hop indonesia", ["#7f8fd1", "#2f3a7a"]], ["Religi", "religi islami", ["#6fb59f", "#245a4b"]], ["Jawa dan Campursari", "campursari", ["#c4a86a", "#5f4a1c"]], ["Akustik", "akustik indonesia", ["#8db3e0", "#2f4f7a"]], ["Anak 90-an", "lagu 90an indonesia", ["#b88fc9", "#5e3f6b"]], ["K-Pop", "kpop", ["#d68fb0", "#7a3f58"]], ["Lo-Fi", "lofi", ["#8fc9b0", "#2f6b52"]]];
async function plTracks(d) {
  const k = "pl:" + d.id, c = cache.get(k, 6 * H);
  if (c) return c;
  const rs = await pool(d.terms.map((q) => () => iSearchC(q, 7, 6 * H)), 4), out = [], seen = new Set();
  for (let r = 0; r < 8; r++) for (const l of rs) { const x = l && l[r]; if (x && !seen.has(x.id)) { seen.add(x.id); out.push(x); } }
  if (out.length) cache.set(k, out);
  return out.length ? out : (cache.stale(k) || []);
}
async function artistTracks(n) {
  const l = await iSearchC(n, 25, 6 * H), k = norm(n).split(" ")[0], f = l.filter((x) => norm(x.artist).includes(k));
  return f.length ? f : l;
}

/* ---------- Audius: lagu penuh ---------- */
const HOSTS = ["https://api.audius.co", "https://discoveryprovider.audius.co", "https://discoveryprovider2.audius.co", "https://discoveryprovider3.audius.co"];
let AH = load("ah", "");
async function moreHosts() { try { const j = await (await fetchT("https://api.audius.co", 6000)).json(); return (j.data || []).filter((h) => /^https:\/\//.test(h)); } catch (e) { return []; } }
async function aud(path, params) {
  const qs = new URLSearchParams({ ...params, app_name: APP }); let err;
  const attempt = async (hs) => {
    for (const h of hs) {
      try {
        const r = await fetchT(h + path + "?" + qs, 7000);
        if (!r.ok) throw Error("HTTP " + r.status);
        const j = await r.json();
        if (!Array.isArray(j.data)) throw Error("Respons tidak dikenal");
        if (h !== AH) { AH = h; save("ah", h); }
        return j.data;
      } catch (e) { err = e; }
    }
    return null;
  };
  let d = await attempt([...new Set([AH, ...HOSTS].filter(Boolean))]); if (d) return d;
  d = await attempt((await moreHosts()).slice(0, 4)); if (d) return d;
  throw err || Error("Tidak bisa terhubung ke Audius");
}
const mapA = (r) => {
  if (!r || r.is_streamable === false || r.is_delete || !r.id) return null;
  const a = r.artwork || {};
  return { id: "A:" + r.id, src: "audius", aid: r.id, title: r.title || "Tanpa judul", artist: r.user?.name || "Artis", img: a["1000x1000"] || a["480x480"] || a["150x150"] || "", md: a["480x480"] || a["150x150"] || "", th: a["480x480"] || a["150x150"] || "", link: r.permalink ? "https://audius.co" + r.permalink : "", fd: r.duration || 0 };
};
const audUrl = (aid) => `${AH || HOSTS[0]}/v1/tracks/${aid}/stream?app_name=${APP}`;
const streamUrl = (t) => (t.local ? t.url : t.src === "audius" ? audUrl(t.aid) : t.url);

let FU = load("fu", {});
async function fullOf(t) {
  if (!t.prev || t.full || t.local) return t;
  const f = FU[t.id];
  if (f) return { ...t, full: true, url: audUrl(f) };
  if (f === 0) return t;
  try {
    const l = (await aud("/v1/tracks/search", { query: cleanTitle(t.title) + " " + t.artist, limit: 6 })).filter((r) => r && r.is_streamable !== false && !r.is_delete);
    const nt = norm(t.title), k = norm(t.artist).split(" ")[0];
    const hit = l.find((r) => norm(r.title) === nt && (norm(r.user?.name).includes(k) || (norm(t.artist).includes(norm(r.user?.name)) && norm(r.user?.name).length > 2)));
    FU[t.id] = hit ? hit.id : 0;
    if (Object.keys(FU).length > 400) FU = Object.fromEntries(Object.entries(FU).slice(-300));
    save("fu", FU);
    return hit ? { ...t, full: true, url: audUrl(hit.id) } : t;
  } catch (e) { return t; }
}
const isFull = (t) => t.src === "audius" || t.local || t.full || !!FU[t.id];

/* ---------- lirik: LRCLIB ---------- */
const LY = new Map();
async function fetchLrc(t) {
  if (t.local) return null;
  if (LY.has(t.id)) return LY.get(t.id);
  const ck = "ly:" + (t.title || "") + "|" + (t.artist || ""), hit = load(ck, null);
  if (hit) { LY.set(t.id, hit); return hit; }
  const ti = cleanTitle(t.title), ar = t.artist, ma = mainArtist(t.artist), fd = t.fd || 0;
  const best = (arr) => {
    const a = Array.isArray(arr) ? arr : [], sy = a.filter((r) => r.syncedLyrics), p = sy.length ? sy : a.filter((r) => r.plainLyrics);
    if (!p.length) return null;
    if (fd) p.sort((x, y) => Math.abs((x.duration || 1e4) - fd) - Math.abs((y.duration || 1e4) - fd));
    return p[0];
  };
  const L = "https://lrclib.net/api/", e = encodeURIComponent;
  const tries = [
    async () => (fd ? await jget(`${L}get?artist_name=${e(ma)}&track_name=${e(ti)}&album_name=${e(t.album || "")}&duration=${fd}`, 7000) : null),
    async () => { const j = await jget(`${L}get?artist_name=${e(ar)}&track_name=${e(ti)}`, 7000); return j && (j.syncedLyrics || j.plainLyrics) ? j : null; },
    async () => best(await jget(`${L}search?track_name=${e(ti)}&artist_name=${e(ma)}`, 7000)),
    async () => best(await jget(`${L}search?q=${e(ti + " " + ma)}`, 7000)),
    async () => { const j = await jget(`https://api.lyrics.ovh/v1/${e(ma)}/${e(ti)}`, 7000); return j && j.lyrics ? { plainLyrics: j.lyrics } : null; },
  ];
  let res = null;
  for (const p of tries.map((f) => f().catch(() => null))) { const r = await p; if (r) { res = r; break; } }
  LY.set(t.id, res);
  if (res && (res.syncedLyrics || res.plainLyrics)) {
    const ks = load("lyk", []); ks.push(ck);
    while (ks.length > 60) { try { localStorage.removeItem("nf:" + ks.shift()); } catch (e) { /* abaikan */ } }
    save("lyk", ks); save(ck, { syncedLyrics: res.syncedLyrics || "", plainLyrics: res.plainLyrics || "" });
  }
  return res;
}
function parseLrc(s) {
  const out = [];
  for (const line of String(s || "").split(/\r?\n/)) {
    const m = [...line.matchAll(/\[(\d+):(\d+(?:\.\d+)?)\]/g)];
    if (!m.length) continue;
    const text = line.replace(/\[[^\]]*\]/g, "").trim();
    for (const x of m) out.push([+x[1] * 60 + +x[2], text || "♪"]);
  }
  return out.sort((a, b) => a[0] - b[0]);
}

/* ---------- warna dominan sampul: lembut, tidak pernah neon ---------- */
const TC = new Map();
function hashColor(k) { let h = 0; for (const c of String(k)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return [h % 360, 28, 38]; }
function tintOf(t) {
  return new Promise((res) => {
    const key = t.id; if (TC.has(key)) return res(TC.get(key));
    const src = t.th || t.img, done = (c) => { TC.set(key, c); res(c); };
    if (!src || src.startsWith("data:")) return done(hashColor(key));
    const im = new Image(); im.crossOrigin = "anonymous";
    im.onload = () => {
      try {
        const cv = document.createElement("canvas"); cv.width = cv.height = 24;
        const x = cv.getContext("2d", { willReadFrequently: true }); x.drawImage(im, 0, 0, 24, 24);
        const d = x.getImageData(0, 0, 24, 24).data; let r = 0, g = 0, b = 0, w = 0;
        for (let i = 0; i < d.length; i += 4) {
          const mx = Math.max(d[i], d[i + 1], d[i + 2]), mn = Math.min(d[i], d[i + 1], d[i + 2]), s = mx ? (mx - mn) / mx : 0, wt = 0.2 + s * s * 2;
          r += d[i] * wt; g += d[i + 1] * wt; b += d[i + 2] * wt; w += wt;
        }
        r /= w; g /= w; b /= w;
        /* ke HSL, lalu batasi kejenuhan (maks 46%) dan kecerahan agar tak pernah neon */
        const mx = Math.max(r, g, b) / 255, mn = Math.min(r, g, b) / 255, l = (mx + mn) / 2, dl = mx - mn;
        let hh = 0, s = 0;
        if (dl) {
          s = dl / (1 - Math.abs(2 * l - 1));
          const R = r / 255, G = g / 255, B = b / 255;
          hh = mx === R ? ((G - B) / dl) % 6 : mx === G ? (B - R) / dl + 2 : (R - G) / dl + 4; hh = (hh * 60 + 360) % 360;
        }
        done([Math.round(hh), Math.round(Math.min(s, 0.46) * 100), Math.round(Math.min(Math.max(l, 0.3), 0.5) * 100)]);
      } catch (e) { done(hashColor(key)); }
    };
    im.onerror = () => done(hashColor(key));
    im.src = src; setTimeout(() => { if (!TC.has(key)) done(hashColor(key)); }, 2500);
  });
}
