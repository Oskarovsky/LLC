#!/usr/bin/env bash
# Build static export and publish to slyk VPS as labs.slyk.pl
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
HOST="${DEPLOY_HOST:-91.205.75.145}"
SSH_KEY="${SSH_KEY:-$HOME/.ssh/id_ed25519}"
SSH=(ssh -i "$SSH_KEY" -o BatchMode=yes "root@$HOST")
REMOTE_DIR=/var/www/slyk/labs
NGINX_NAME=nginx-labs.slyk.pl

cd "$ROOT"
npm run build

echo "==> Upload out/ → $HOST:$REMOTE_DIR"
"${SSH[@]}" "mkdir -p '$REMOTE_DIR'"
rsync -az --delete -e "ssh -i $SSH_KEY -o BatchMode=yes" \
  "$ROOT/out/" "root@$HOST:$REMOTE_DIR/"

echo "==> nginx vhost"
scp -i "$SSH_KEY" -o BatchMode=yes \
  "$ROOT/deploy/nginx-labs.slyk.pl.conf" \
  "root@$HOST:/etc/nginx/sites-available/$NGINX_NAME"
"${SSH[@]}" "ln -sfn /etc/nginx/sites-available/$NGINX_NAME /etc/nginx/sites-enabled/$NGINX_NAME && nginx -t && systemctl reload nginx"

if ! "${SSH[@]}" "test -f /etc/letsencrypt/live/labs.slyk.pl/fullchain.pem"; then
  echo "==> Let's Encrypt"
  "${SSH[@]}" "certbot --nginx -d labs.slyk.pl --non-interactive --agree-tos -m admin@slyk.pl --redirect || certbot --nginx -d labs.slyk.pl --non-interactive --agree-tos --register-unsafely-without-email --redirect"
else
  echo "==> Cert already present for labs.slyk.pl"
fi

"${SSH[@]}" "chown -R www-data:www-data '$REMOTE_DIR'"
echo "Gotowe: https://labs.slyk.pl/"
