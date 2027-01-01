// Darmon — dori vaqti eslatmasi (Web Push).
// Serverda faqat qurilmaning push manzili va ichish SOATLARI turadi. Dori nomi yuborilmaydi va saqlanmaydi:
// nomni telefonning o'zi (sw.js) o'z xotirasidan o'qib ko'rsatadi.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import * as wpMod from "web-push";
const webpush = wpMod.default ?? wpMod;

const HOSTS = [/^fcm\.googleapis\.com$/, /(^|\.)push\.apple\.com$/, /(^|\.)push\.services\.mozilla\.com$/, /(^|\.)notify\.windows\.com$/];
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/, DATE = /^\d{4}-\d{2}-\d{2}$/;
const MAX_SUBS = 20000, WINDOW = 20, REPEAT = 30;
const mins = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
const prevDay = (d) => new Date(Date.parse(d + "T00:00:00Z") - 864e5).toISOString().slice(0, 10);

export function localNow(tz, at = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(at).map((x) => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, min: Number(p.hour) * 60 + Number(p.minute) };
}

export function validate(b) {
  const s = b?.sub; let u;
  try { u = new URL(s.endpoint); } catch { return null; }
  if (u.protocol !== "https:" || u.port || u.username || s.endpoint.length > 1000 || !HOSTS.some((h) => h.test(u.hostname))) return null;
  const k = s.keys; if (!k || !/^[\w-]{80,100}=*$/.test(k.p256dh || "") || !/^[\w-]{16,40}=*$/.test(k.auth || "")) return null;
  try { localNow(String(b.tz)); } catch { return null; }
  const times = (Array.isArray(b.times) ? b.times : []).slice(0, 100)
    .filter((x) => x && TIME.test(x.t) && DATE.test(x.s) && (x.e == null || DATE.test(x.e))).map((x) => ({ t: x.t, s: x.s, e: x.e ?? null }));
  const done = {};
  for (const [d, l] of Object.entries(b.done && typeof b.done === "object" ? b.done : {}).slice(0, 3)) if (DATE.test(d) && Array.isArray(l)) done[d] = l.filter((t) => TIME.test(t)).slice(0, 100);
  return { sub: { endpoint: s.endpoint, keys: { p256dh: k.p256dh, auth: k.auth } }, tz: String(b.tz), times, done };
}

/** Hozir qaysi eslatmalar yuborilishi kerak. key: sana|soat|1 yoki 2 (30 daqiqadan keyingi takror) */
export function due(rec, at = new Date()) {
  const n = localNow(rec.tz, at), out = [];
  for (const [date, now] of [[n.date, n.min], [prevDay(n.date), n.min + 1440]]) {
    for (const t of new Set(rec.times.filter((x) => x.s <= date && (x.e == null || date <= x.e)).map((x) => x.t))) {
      if (rec.done?.[date]?.includes(t)) continue;
      const late = now - mins(t);
      if (late >= 0 && late < WINDOW && !rec.sent[`${date}|${t}|1`]) out.push({ key: `${date}|${t}|1`, t, date, again: false });
      else if (late >= REPEAT && late < REPEAT + WINDOW && !rec.sent[`${date}|${t}|2`]) out.push({ key: `${date}|${t}|2`, t, date, again: true });
    }
  }
  return out;
}

export function createPush(dir, { send, contact } = {}) {
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  const read = (f, d) => { const p = path.join(dir, f); return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : d; };
  const write = (f, o) => { const p = path.join(dir, f); fs.writeFileSync(p + ".tmp", JSON.stringify(o), { mode: 0o600 }); fs.renameSync(p + ".tmp", p); };
  let vapid = read("vapid.json", null);
  if (!vapid) { vapid = webpush.generateVAPIDKeys(); write("vapid.json", vapid); }
  const subs = new Map(Object.entries(read("subs.json", {})));
  let dirty = false, busy = false;
  const save = () => { if (dirty) { dirty = false; write("subs.json", Object.fromEntries(subs)); } };
  const id = (e) => crypto.createHash("sha256").update(e).digest("hex");
  const vapidDetails = { subject: contact || "https://example.com", publicKey: vapid.publicKey, privateKey: vapid.privateKey };
  const post = send || ((sub, data) => webpush.sendNotification(sub, data, { vapidDetails, TTL: 1200, urgency: "high", timeout: 10000 }));
  async function deliver(k, rec, msg) {
    try { await post(rec.sub, JSON.stringify(msg)); return true; }
    catch (e) {
      if (e?.statusCode === 404 || e?.statusCode === 410) { subs.delete(k); dirty = true; }
      else console.error("push", e?.statusCode || e?.code || e?.message);
      return false;
    }
  }
  return {
    publicKey: vapid.publicKey,
    get size() { return subs.size; },
    put(body, at = new Date()) {
      const v = validate(body); if (!v) return 400;
      const k = id(v.sub.endpoint), old = subs.get(k);
      if (!old && subs.size >= MAX_SUBS) return 503;
      const sent = { ...(old?.sent || {}) }, had = new Set((old?.times || []).map((x) => x.t));
      // yangi qo'shilgan, lekin bugun soati o'tib ketgan vaqt uchun darhol signal chalinmasin
      const n = localNow(v.tz, at);
      for (const x of v.times) if (!had.has(x.t) && mins(x.t) < n.min) { sent[`${n.date}|${x.t}|1`] = 1; sent[`${n.date}|${x.t}|2`] = 1; }
      subs.set(k, { ...v, sent }); dirty = true; save(); return 204;
    },
    remove(endpoint) { if (typeof endpoint === "string" && subs.delete(id(endpoint))) { dirty = true; save(); } return 204; },
    async test(endpoint) { const k = typeof endpoint === "string" ? id(endpoint) : "", r = subs.get(k); if (!r) return 404; const ok = await deliver(k, r, { test: true }); save(); return ok ? 204 : 502; },
    async tick(at = new Date()) {
      if (busy) return; busy = true;
      try {
        const jobs = [];
        for (const [k, r] of subs) {
          const keep = prevDay(localNow(r.tz, at).date);
          for (const s of Object.keys(r.sent)) if (s.slice(0, 10) < keep) { delete r.sent[s]; dirty = true; }
          for (const d of due(r, at)) jobs.push([k, d]);
        }
        for (let i = 0; i < jobs.length; i += 50) await Promise.all(jobs.slice(i, i + 50).map(async ([k, d]) => {
          const r = subs.get(k); if (!r || r.sent[d.key] || r.done?.[d.date]?.includes(d.t)) return;
          if (await deliver(k, r, { t: d.t, d: d.date, again: d.again })) { const c = subs.get(k); if (c) c.sent[d.key] = 1; dirty = true; } // xato bo'lsa keyingi aylanishda qayta urinadi
        }));
        save();
      } finally { busy = false; }
    },
  };
}
