# Darmon
Onalar uchun: bolalarga dori berish jadvali, retsept va analiz tahlili. Foydalanuvchi bilan o'zbekcha (lotin), sodda va qisqa gaplash.

## Buyruqlar
- `npm run build` — `src/app.js` dan `public/app.js` va `claude/` ni yig'adi. `public/app.js` va `claude/` ni qo'lda o'zgartirma.
- `npm test` — eslatma vaqtlari (`tests/push.mjs`) va brauzer testi (`tests/ui.cjs`, Playwright kerak).
- `npm start` — server (`.env` dan o'qiydi). O'rnatish: `README.md`, `deploy/install.sh`.

## Tuzilishi
- `public/index.html` — sahifa va CSS; `src/app.js` — butun mantiq; `public/sw.js` — oflayn va bildirishnoma (o'zgarsa `darmon-vN` ni oshir).
- `server.js`, `api/analyze.js` (Claude API), `lib/prompts.js` (ko'rsatmalar), `lib/push.js` (eslatma).
- `claude/` — Claude ichidagi ochiq sahifa fayllari: https://claude.ai/artifact/UAivW1teB3jqru84vShxii . U yerda server, signal va PDF yo'q; `CL` o'zgaruvchisi shu rejimni bildiradi.

## Buzilmasligi shart
- **Foydalanuvchi ma'lumoti localStorage'da** (`people`, `people-act`, `sch-meds`, `sch-taken`...). Kalit va shaklni o'zgartirsang, eski ma'lumotni ko'chir: odamlar sahifani hozir ishlatyapti.
- Har bolaning dorisi alohida (`pid`). Dori boshqa bolaga o'tib qolmasin; bola o'chsa, dorilari ham o'chadi.
- Xavfsizlik ogohlantirishlari qolsin: ikki barobar bermaslik, bir dorining yaqin ikki dozasi, tabletkani bo'lish.
- Tabletka bo'lagi so'z bilan yoziladi ("Tabletkaning yarmi"), 0,5 emas.
- Serverga dori nomi yuborilmaydi, faqat soatlar.
- Yangi matn: o'zbekcha eski lotinda yoz (`o'`, `sh`), yangi alifbo va kirill o'zi o'giriladi; ruschasini `RU` ga qo'sh. Foydalanuvchi matni va dori nomiga `data-ai` qo'y.
- Dizayn: jadval birinchi oyna; bola ismi, dori nomi, miqdori, ovqat va "Ichirdim" telefonda surmasdan ko'rinsin.

## Hali qilinmagan
- Serverga o'rnatish va signalni haqiqiy telefonda sinash. Haqiqiy Claude API javobi bilan server versiyasini sinash.
