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

if ! "${SSH[@]}" "test -f /etc/letsencrypt/live/labs.slyk.pl/fullchain.pem"; then
  echo "==> Bootstrap HTTP vhost + certbot (first run)"
  "${SSH[@]}" "cat > /etc/nginx/sites-available/$NGINX_NAME <<'EOF'
server {
    listen 80;
    listen [::]:80;
    server_name labs.slyk.pl;
    root /var/www/slyk/labs;
    index index.html;
    location = / { return 302 /pl/; }
    location / { try_files \$uri \$uri.html \$uri/ =404; }
}
EOF
ln -sfn /etc/nginx/sites-available/$NGINX_NAME /etc/nginx/sites-enabled/$NGINX_NAME
nginx -t && systemctl reload nginx
certbot --nginx -d labs.slyk.pl --non-interactive --agree-tos -m admin@slyk.pl --redirect"
fi

echo "==> nginx vhost with TLS"
scp -i "$SSH_KEY" -o BatchMode=yes \
  "$ROOT/deploy/nginx-labs.slyk.pl.conf" \
  "root@$HOST:/etc/nginx/sites-available/$NGINX_NAME"
"${SSH[@]}" "ln -sfn /etc/nginx/sites-available/$NGINX_NAME /etc/nginx/sites-enabled/$NGINX_NAME && nginx -t && systemctl reload nginx"
"${SSH[@]}" "chown -R www-data:www-data '$REMOTE_DIR'"
echo "Gotowe: https://labs.slyk.pl/"
