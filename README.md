# Nerofy Web

Versi komputer dari aplikasi Android **Nerofy** (0.13.2). Tampilan kaca buram ala iOS/macOS, mode terang dan gelap, tanpa warna neon, sampul HD sampai 1200 px.

**Fitur:** Top 50 Indonesia, viral TikTok, playlist, pencarian, lirik tersinkron (4 gaya), video lirik, mashup dua lagu, antrean, equalizer 5 band, timer tidur, kecepatan putar, Disukai dan playlist sendiri, riwayat, lagu dari komputer (pilih file/folder atau tarik-lepas), tombol media keyboard, pintasan keyboard.
Sumber: Apple Music Indonesia (daftar, sampul, pratinjau 30 dtk), Audius (lagu penuh bila ada), LRCLIB (lirik). Tanpa kunci API.

Tidak dibawa dari Android: Spotify, Pulau Dinamis, rekam layar. Navigasi berupa bar melayang di bawah, mini player di atasnya.

## Pakai di GitHub Pages (gratis, tanpa instal apa pun)
1. Buat repository baru di GitHub, unggah semua isi folder ini ke branch `main`.
2. Repository → **Settings → Pages → Source: GitHub Actions**.
3. Tunggu workflow **Deploy ke GitHub Pages** selesai (tab Actions). Alamatnya `https://NAMA.github.io/NAMA-REPO/`.
4. Buka di Edge/Chrome → ikon **Pasang** di bar alamat (atau tombol unduh di pojok atas aplikasi). Nerofy akan punya jendela dan ikon sendiri di Windows.

## Aplikasi Windows (.exe)
Tab **Actions → Bangun aplikasi Windows (.exe) → Run workflow**. Hasil (installer dan versi portable) ada di *Artifacts*. Memberi tag `v1.0.0` akan melampirkannya ke Release otomatis.
Cara lokal: `cd desktop`, salin isi web ke `desktop/app/`, lalu `npm install && npm start`.

## Coba di komputer
`python -m http.server 8000` lalu buka `http://localhost:8000`.

## Pintasan
Spasi putar/jeda · ← → mundur/maju 5 dtk · Shift+← → sebelumnya/berikutnya · ↑ ↓ volume · M bisukan · S acak · R ulangi · F pemutar penuh · L lirik · Q antrean · V video lirik · / cari · Esc tutup.

## Struktur
`index.html` · `css/style.css` (seluruh tema) · `js/data.js` (API) · `js/player.js` (audio, lirik, video, mashup) · `js/app.js` (halaman, navigasi) · `sw.js` + `manifest.webmanifest` (PWA) · `desktop/` (Electron).

Hak cipta lagu dan sampul milik para artis dan pemilik layanan masing-masing.
