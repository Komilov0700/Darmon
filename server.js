// Darmon — o'z serverda ishlash uchun Node.js server (qo'shimcha kutubxonasiz)
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import analyze from "./api/analyze.js";
import { createPush } from "./lib/push.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const PUB = path.join(here, "public");
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || "127.0.0.1";
const TRUST_PROXY = process.env.TRUST_PROXY !== "0"; // Caddy/Nginx orqasida ishlaganda
const MAX_BODY = 12 * 1024 * 1024;

const push = createPush(process.env.DATA_DIR || path.join(here, "data"), { contact: process.env.PUSH_CONTACT || (process.env.DOMAIN ? `https://${process.env.DOMAIN}` : undefined) });
setInterval(() => push.tick().catch((e) => console.error("tick", e)), 15000);

const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json", ".webmanifest": "application/manifest+json",
};
const SEC = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(self), microphone=(), geolocation=()",
  "X-Frame-Options": "DENY",
};

function clientIp(req) {
  if (TRUST_PROXY) {
    const real = req.headers["x-real-ip"];
    if (typeof real === "string" && real) return real.trim();
    const xff = String(req.headers["x-forwarded-for"] || "").split(",").map((s) => s.trim()).filter(Boolean);
    if (xff.length) return xff[xff.length - 1]; // proksi qo'shgan oxirgi manzil
  }
  return req.socket.remoteAddress || "anon";
}

async function handleApi(req, res) {
  const chunks = [];
  let size = 0;
  for await (const c of req) {
    size += c.length;
    if (size > MAX_BODY) { res.writeHead(413, { "content-type": "application/json", ...SEC }); res.end('{"code":"too_big"}'); return; }
    chunks.push(c);
  }
  const headers = new Headers({ "content-type": "application/json", "x-darmon-ip": clientIp(req) });
  const r = await analyze.fetch(new Request("http://local/api/analyze", { method: req.method, headers, body: req.method === "POST" ? Buffer.concat(chunks) : undefined }));
  res.writeHead(r.status, { ...Object.fromEntries(r.headers), ...SEC });
  if (!r.body) return res.end();
  const rd = r.body.getReader();
  req.on("close", () => rd.cancel().catch(() => {}));
  for (;;) { const { done, value } = await rd.read(); if (done) break; res.write(value); }
  res.end();
}

const pushHits = new Map();
setInterval(() => pushHits.clear(), 60000).unref();
async function handlePush(req, res) {
  const end = (code, obj) => { res.writeHead(code, { "content-type": "application/json", "cache-control": "no-store", ...SEC }); res.end(obj ? JSON.stringify(obj) : undefined); };
  const p = req.url.split("?")[0];
  if (p === "/api/push/key" && req.method === "GET") return end(200, { key: push.publicKey });
  if (req.method !== "POST") return end(405);
  const ip = clientIp(req), n = (pushHits.get(ip) || 0) + 1; pushHits.set(ip, n);
  if (n > 120) return end(429);
  const chunks = []; let size = 0;
  for await (const c of req) { size += c.length; if (size > 32768) return end(413); chunks.push(c); }
  let b; try { b = JSON.parse(Buffer.concat(chunks)); } catch { return end(400); }
  if (p === "/api/push/save") return end(push.put(b));
  if (p === "/api/push/remove") return end(push.remove(b?.endpoint));
  if (p === "/api/push/test") return end(await push.test(b?.endpoint));
  return end(404);
}

function handleStatic(req, res) {
  let p;
  try { p = decodeURIComponent(new URL(req.url, "http://x").pathname); } catch { res.writeHead(400); return res.end(); }
  if (p === "/") p = "/index.html";
  const file = path.join(PUB, path.normalize(p));
  if (!file.startsWith(PUB + path.sep)) { res.writeHead(403); return res.end(); }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) {
      // noma'lum sahifa -> ilovaning o'zi
      if (!path.extname(p)) return sendFile(path.join(PUB, "index.html"), res, "no-cache");
      res.writeHead(404, SEC); return res.end("Not found");
    }
    const ext = path.extname(file);
    const cache = ext === ".html" || p === "/sw.js" || p === "/app.js" ? "no-cache" : "public, max-age=604800";
    sendFile(file, res, cache);
  });
}
function sendFile(file, res, cache) {
  res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream", "cache-control": cache, ...SEC });
  fs.createReadStream(file).pipe(res);
}

const server = http.createServer((req, res) => {
  if (req.url === "/health") { res.writeHead(200, { "content-type": "text/plain" }); return res.end("ok"); }
  if (req.url.startsWith("/api/analyze")) {
    handleApi(req, res).catch((e) => { console.error(e); if (!res.headersSent) res.writeHead(500); res.end(); });
    return;
  }
  if (req.url.startsWith("/api/push/")) {
    handlePush(req, res).catch((e) => { console.error(e); if (!res.headersSent) res.writeHead(500); res.end(); });
    return;
  }
  if (req.method !== "GET" && req.method !== "HEAD") { res.writeHead(405); return res.end(); }
  handleStatic(req, res);
});
server.requestTimeout = 0;      // tahlil oqimi 5 daqiqagacha davom etishi mumkin
server.headersTimeout = 30000;
server.listen(PORT, HOST, () => console.log(`Darmon: http://${HOST}:${PORT}`));
