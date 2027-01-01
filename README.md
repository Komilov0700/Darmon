# Darmon — retsept va analiz tahlili

Shifokor yozgan retsept va analizlarni Claude yordamida sodda, ilmiy asosda tushuntiruvchi web ilova (telefonga o'rnatiladigan PWA).

## Serverga o'rnatish (tavsiya: Docker + Caddy, HTTPS avtomatik)

Kerak: Ubuntu 22.04/24.04 server, domen (A yozuvi server IP manziliga qaratilgan), Anthropic API kalit (console.anthropic.com).

```bash
# 1. Arxivni serverga yuklang (o'z kompyuteringizdan)
scp darmon.zip root@SERVER_IP:/opt/

# 2. Serverda
ssh root@SERVER_IP
cd /opt && apt-get install -y unzip && unzip darmon.zip && cd darmon
bash deploy/install.sh        # domen va API kalitni so'raydi, qolganini o'zi qiladi
```

Serverda boshqa saytlar bo'lsa: o'rnatuvchi 80/443 portlar bandligini ko'radi. Nginx bo'lsa, faqat `darmon` uchun yangi sayt fayli qo'shadi; boshqa sayt sozlamalariga tegmaydi. Boshqa dastur band qilgan bo'lsa, hech narsani o'zgartirmay, nima qilishni yozadi.

## Eslatma signali
HTTPS orqali ochilganda "Dori jadvali" bo'limida yoqiladi. iPhone'da (iOS 16.4+) avval bosh ekranga qo'shiladi. Kalitlar va obunalar `darmon_data` hajmida; uni o'chirmang, aks holda hamma eslatmani qayta yoqishi kerak bo'ladi. Serverda faqat soatlar saqlanadi, dori nomlari emas.

Tekshirish: `docker compose ps`, loglar: `docker compose logs -f darmon`.
Yangilash: yangi fayllarni ustidan yozing va `docker compose up -d --build`.

## Docker'siz variant (Node.js 22 + Nginx + systemd)

```bash
adduser --system --group darmon
cp -r darmon /opt/darmon && cd /opt/darmon && npm ci --omit=dev
cp .env.example .env && nano .env            # ANTHROPIC_API_KEY ni yozing
chown -R darmon:darmon /opt/darmon && chmod 600 .env
cp deploy/darmon.service /etc/systemd/system/ && systemctl enable --now darmon
cp deploy/nginx-darmon.conf /etc/nginx/sites-available/darmon   # DOMAIN_NOMI ni almashtiring
ln -s /etc/nginx/sites-available/darmon /etc/nginx/sites-enabled/ && nginx -t && systemctl reload nginx
certbot --nginx -d DOMENINGIZ                 # HTTPS
```

## Sozlamalar (.env)
- `ANTHROPIC_API_KEY` — majburiy.
- `CLAUDE_MODEL` — standart `claude-opus-5-5`.
- `RATE_PER_HOUR` — bitta IP uchun soatlik tahlil chegarasi (standart 30).
- `DOMAIN` — Docker + Caddy varianti uchun.

## Tuzilishi
- `server.js` — Node.js server: ilova fayllari + `/api/analyze` + `/health`.
- `api/analyze.js` — Claude API'ga so'rov, javob oqim (stream) bilan qaytadi.
- `lib/prompts.js` — tahlil ko'rsatmalari (faqat serverda, foydalanuvchiga ko'rinmaydi).
- `public/` — ilova (index.html, app.js, sw.js, manifest, ikonlar). Foydalanuvchi ma'lumotlari faqat uning qurilmasida saqlanadi.
- `src/app.js` — app.js ning manbasi. O'zgartirgandan keyin: `npm install && npm run build`
- `claude/` — Claude ichidagi sahifa fayllari (build yaratadi). `tests/` — testlar: `npm test`
