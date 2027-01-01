#!/usr/bin/env bash
# Darmon — Ubuntu/Debian serverga o'rnatish. Serverdagi boshqa saytlarga tegmaydi.
set -euo pipefail
cd "$(dirname "$0")/.."
say() { printf '\n>> %s\n' "$*"; }
die() { printf '\nXATO: %s\n' "$*" >&2; exit 1; }
[ "$(id -u)" = 0 ] || die "root bilan ishga tushiring: sudo bash deploy/install.sh"
command -v ss >/dev/null 2>&1 || { apt-get update -qq && apt-get install -y -qq iproute2; } || true
command -v ss >/dev/null 2>&1 || die "'ss' dasturi kerak (iproute2 paketi). Usiz band portlarni aniqlab bo'lmaydi."
listening() { local o; o=$(ss -Hltn "sport = :$1") || die "Portlarni tekshirib bo'lmadi"; [ -n "$o" ]; }
getenv() { sed -n "s/^$1=//p" .env | tail -1; }
setenv() { # qiymat ichidagi maxsus belgilar buzilmasligi uchun sed ishlatilmaydi
  local t; t=$(mktemp); grep -v "^$1=" .env > "$t" || true; printf '%s=%s\n' "$1" "$2" >> "$t"; cat "$t" > .env; rm -f "$t"; }

[ -f .env ] || cp .env.example .env
chmod 600 .env
DOMAIN=$(getenv DOMAIN)
if [ -z "$DOMAIN" ]; then read -rp "Domeningiz (masalan darmon.uz): " DOMAIN; fi
[[ "$DOMAIN" =~ ^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$ ]] || die "Domen noto'g'ri: '$DOMAIN' (https:// siz, kichik harfda yozing)"
setenv DOMAIN "$DOMAIN"
if [ -z "$(getenv ANTHROPIC_API_KEY)" ]; then
  read -rsp "ANTHROPIC_API_KEY (ekranda ko'rinmaydi): " KEY; echo
  [ -n "$KEY" ] || die "API kalit bo'sh"
  setenv ANTHROPIC_API_KEY "$KEY"
fi

if ! command -v docker >/dev/null 2>&1; then say "Docker o'rnatilmoqda"; curl -fsSL https://get.docker.com | sh; fi
docker compose version >/dev/null 2>&1 || die "'docker compose' topilmadi. docker-compose-plugin paketini o'rnating."

ours() { local o; o=$(docker compose --profile caddy ps --status running --services 2>/dev/null) || return 1; grep -qx "$1" <<<"$o"; }
# ichki port
P=$(getenv APP_PORT); P=${P:-3000}
if ! ours darmon; then while listening "$P"; do P=$((P+1)); done; fi
setenv APP_PORT "$P"

# kim 80/443 ni ushlab turibdi
MODE=caddy
if ! ours caddy && { listening 80 || listening 443; }; then
  if systemctl is-active --quiet nginx 2>/dev/null; then MODE=nginx; else MODE=manual; fi
fi

say "Darmon yig'ilmoqda va ishga tushirilmoqda (ichki port: $P)"
if [ "$MODE" = caddy ]; then docker compose --profile caddy up -d --build; else docker compose up -d --build darmon; fi
for _ in $(seq 30); do curl -fsS "http://127.0.0.1:$P/health" >/dev/null 2>&1 && OK=1 && break; sleep 1; done
[ "${OK:-}" = 1 ] || { docker compose logs --tail 30 darmon; die "Darmon ishga tushmadi, yuqoridagi logni ko'ring."; }

case $MODE in
  nginx)
    say "Nginx topildi: faqat $DOMAIN uchun yangi sayt qo'shiladi"
    if [ -d /etc/nginx/sites-available ]; then F=/etc/nginx/sites-available/darmon; L=/etc/nginx/sites-enabled/darmon; else F=/etc/nginx/conf.d/darmon.conf; L=; fi
    if [ -e "$F" ]; then
      grep -q "$DOMAIN" "$F" && grep -q "127.0.0.1:$P" "$F" || die "$F bor, lekin domen yoki port mos emas. Uni qo'lda tekshiring (kerakli port: $P)."
    else
      if grep -rqsE "server_name[^;]*[[:space:]]${DOMAIN//./\\.}([[:space:];]|$)" /etc/nginx/sites-enabled /etc/nginx/conf.d; then die "$DOMAIN nginx'da allaqachon boshqa sayt uchun ishlatilgan. Boshqa domen yoki subdomen tanlang."; fi
      sed "s/DOMAIN_NOMI;.*/$DOMAIN;/; s/127\.0\.0\.1:3000/127.0.0.1:$P/" deploy/nginx-darmon.conf > "$F"
      [ -z "$L" ] || ln -s "$F" "$L"
      if ! nginx -t; then rm -f "$F" ${L:+"$L"}; die "Nginx sozlamasi xato chiqdi. Qo'shilgan fayl olib tashlandi, boshqa saytlar o'zgarmadi."; fi
      systemctl reload nginx
    fi
    if command -v certbot >/dev/null 2>&1; then certbot --nginx -d "$DOMAIN" --redirect || say "HTTPS olinmadi. Domen shu serverga qaraganini tekshirib, qayta bajaring: certbot --nginx -d $DOMAIN"
    else say "HTTPS uchun bajaring: apt-get install -y certbot python3-certbot-nginx && certbot --nginx -d $DOMAIN --redirect"; fi ;;
  manual)
    say "80/443 portni boshqa dastur band qilgan, unga tegilmadi. O'sha proksida $DOMAIN ni http://127.0.0.1:$P ga yo'naltiring va HTTPS yoqing."
    ss -ltnp "( sport = :80 or sport = :443 )" ;;
esac
if [ "$MODE" = manual ]; then say "Darmon serverda ishlayapti. Proksi sozlangandan keyin manzil: https://$DOMAIN"; else say "Darmon ishlayapti. Manzil: https://$DOMAIN"; fi
echo "   Eslatma signali faqat https:// orqali ishlaydi."
