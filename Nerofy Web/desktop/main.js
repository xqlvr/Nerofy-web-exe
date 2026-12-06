// Pembungkus Electron: membuka Nerofy Web dalam jendela sendiri di Windows.
const { app, BrowserWindow, session, shell } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 1360, height: 860, minWidth: 900, minHeight: 600,
    backgroundColor: "#09090b", title: "Nerofy",
    icon: path.join(__dirname, "app", "img", "icon-512.png"),
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, autoplayPolicy: "no-user-gesture-required" },
  });
  // Izinkan layanan musik (Apple, Audius, LRCLIB) dibaca dari file lokal tanpa terblokir CORS.
  const allow = ["https://itunes.apple.com/*", "https://rss.applemarketingtools.com/*", "https://lrclib.net/*", "https://api.lyrics.ovh/*", "https://*.audius.co/*", "https://*.mzstatic.com/*", "https://audio-ssl.itunes.apple.com/*"];
  session.defaultSession.webRequest.onHeadersReceived({ urls: allow }, (d, cb) => {
    const h = { ...d.responseHeaders };
    for (const k of Object.keys(h)) if (k.toLowerCase() === "access-control-allow-origin") delete h[k];
    h["Access-Control-Allow-Origin"] = ["*"];
    cb({ responseHeaders: h });
  });
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https:/.test(url)) shell.openExternal(url); return { action: "deny" }; });
  win.loadFile(path.join(__dirname, "app", "index.html"));
}
app.whenReady().then(() => { createWindow(); app.on("activate", () => { if (!BrowserWindow.getAllWindows().length) createWindow(); }); });
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
