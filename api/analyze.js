// Darmon — Claude orqali retsept va analiz tahlili (Vercel Function)
import Anthropic from "@anthropic-ai/sdk";
import { BASE, RX_RULES, RX_FORMAT, LAB_RULES, LAB_FORMAT, VERIFY, CHAT } from "../lib/prompts.js";

const MODEL = process.env.CLAUDE_MODEL || "claude-opus-5-5";
const PER_HOUR = Number(process.env.RATE_PER_HOUR || 30);
const MAX_FILES = 6;
const MAX_CTX = 60000;
const IMG_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);

let client = null;
const hits = new Map(); // ip -> timestamps (bitta server nusxasi doirasida)

function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 3600e3);
  if (list.length >= PER_HOUR) { hits.set(ip, list); return true; }
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < 3600e3)) hits.delete(k);
  return false;
}

const json = (obj, status) =>
  new Response(JSON.stringify(obj), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

function fileBlocks(files) {
  const out = [];
  for (const f of (Array.isArray(files) ? files : []).slice(0, MAX_FILES)) {
    if (!f || typeof f.data !== "string" || !f.data) continue;
    if (f.media_type === "application/pdf") {
      out.push({ type: "document", source: { type: "base64", media_type: "application/pdf", data: f.data } });
    } else if (IMG_TYPES.has(f.media_type)) {
      out.push({ type: "image", source: { type: "base64", media_type: f.media_type, data: f.data } });
    }
  }
  return out;
}

const clip = (s, n = MAX_CTX) => String(s ?? "").slice(0, n);

function build(b) {
  const ctx = clip(b.ctx);
  const files = fileBlocks(b.files);
  const user = (text) => [{ role: "user", content: [...files, { type: "text", text }] }];
  switch (b.kind) {
    case "rx":
      return { system: `${BASE}\n\n${RX_RULES}\n\n${RX_FORMAT}`, messages: user(ctx), effort: "high" };
    case "rx_verify":
      return {
        system: `${BASE}\n\n${RX_RULES}\n\n${RX_FORMAT}`,
        messages: user(
          `${ctx}\n\n${VERIFY}\n\nTEKSHIRILADIGAN TAHLIL:\n${clip(JSON.stringify(b.first ?? {}), 80000)}`
        ),
        effort: "high",
      };
    case "lab":
      return { system: `${BASE}\n\n${LAB_RULES}\n\n${LAB_FORMAT}`, messages: user(ctx), effort: "high" };
    case "chat": {
      const chat = (Array.isArray(b.messages) ? b.messages : [])
        .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
        .slice(-20)
        .map((m) => ({ role: m.role, content: clip(m.content, 4000) }));
      if (!chat.length || chat[chat.length - 1].role !== "user") return null;
      return {
        system: `${BASE}\n\n${CHAT}\n\nBEMOR VA OLDINGI TAHLIL:\n${ctx}`,
        messages: chat,
        effort: "medium",
      };
    }
    default:
      return null;
  }
}

export default {
  async fetch(request) {
    if (request.method !== "POST") return json({ code: "method" }, 405);
    if (!process.env.ANTHROPIC_API_KEY) return json({ code: "no_key" }, 503);
    const ip = request.headers.get("x-darmon-ip") || (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "anon";
    if (limited(ip)) return json({ code: "rate_limited" }, 429);

    let body;
    try { body = await request.json(); } catch { return json({ code: "bad_request" }, 400); }
    const req = build(body || {});
    if (!req) return json({ code: "bad_request" }, 400);

    client ??= new Anthropic();
    const enc = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        const send = (t) => controller.enqueue(enc.encode(t));
        try {
          const s = client.beta.messages.stream({
            model: MODEL,
            max_tokens: 32000,
            betas: ["server-side-fallback-2026-07-01"],
            fallbacks: "default",
            thinking: { type: "adaptive" },
            output_config: { effort: req.effort },
            system: req.system,
            messages: req.messages,
          });
          s.on("text", (delta) => send(delta));
          const fin = await s.finalMessage();
          if (fin.stop_reason === "refusal") send("\u0000ERR:refusal");
          else if (fin.stop_reason === "max_tokens") send("\u0000ERR:max_tokens");
        } catch (e) {
          const code =
            e instanceof Anthropic.RateLimitError ? "busy" :
            e instanceof Anthropic.AuthenticationError ? "no_key" :
            e instanceof Anthropic.BadRequestError ? "bad_input" :
            e instanceof Anthropic.APIError ? "api" : "network";
          console.error("analyze error", code, e?.status, e?.message);
          send("\u0000ERR:" + code);
        }
        controller.close();
      },
    });
    return new Response(stream, {
      headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", "x-accel-buffering": "no" },
    });
  },
};
