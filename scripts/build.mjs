// npm run build: src/app.js -> public/app.js va Claude ichidagi (artifact) versiya -> claude/
import { build } from "esbuild";
import fs from "node:fs";
import * as prompts from "../lib/prompts.js";
process.chdir(new URL("..", import.meta.url).pathname);
await build({ entryPoints: ["src/app.js"], minify: true, charset: "utf8", outfile: "public/app.js", logLevel: "warning" });

let h = fs.readFileSync("public/index.html", "utf8");
const swap = (a, b) => { if (!h.includes(a)) throw new Error("index.html da topilmadi: " + a); h = h.replaceAll(a, b); };
swap("<title>Darmon — retsept va analiz tahlili</title>", "<title>Darmon</title>\n" + fs.readFileSync("scripts/claude-meta.html", "utf8").trim());
swap('<link rel="manifest" href="/manifest.webmanifest">\n', "");
swap('<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">\n', "");
swap("/icons/logo.svg", "icons/logo.svg");
swap('<script src="/app.js" defer></script>', '<script src="prompts.js" defer></script><script src="app.js" defer></script>');
fs.mkdirSync("claude/icons", { recursive: true });
fs.writeFileSync("claude/index.html", h);
fs.writeFileSync("claude/prompts.js", "window.DARMON_PROMPTS=" + JSON.stringify({ ...prompts }).replace(/</g, "\\u003c") + ";\n");
fs.copyFileSync("public/app.js", "claude/app.js");
fs.copyFileSync("public/icons/logo.svg", "claude/icons/logo.svg");
console.log("Tayyor: public/ va claude/");
