#!/usr/bin/env bash
# Instala o actualiza POSTEALO en un VPS Ubuntu/Debian.
#   bash deploy/install.sh postealo.tudominio.com
set -euo pipefail
cd "$(dirname "$0")/.."

DOMAIN="${1:-}"
if ! command -v docker >/dev/null; then
  echo "Instalando Docker…"
  curl -fsSL https://get.docker.com | sh
fi

if [ ! -f deploy/.env ]; then
  [ -n "$DOMAIN" ] || { echo "Uso: bash deploy/install.sh tu.dominio.com"; exit 1; }
  cp deploy/.env.example deploy/.env
  sed -i "s|^POSTEALO_DOMAIN=.*|POSTEALO_DOMAIN=$DOMAIN|" deploy/.env
  sed -i "s|^JWT_SECRET=.*|JWT_SECRET=$(openssl rand -hex 32)|" deploy/.env
  sed -i "s|^POSTGRES_PASSWORD=.*|POSTGRES_PASSWORD=$(openssl rand -hex 16)|" deploy/.env
  chmod 600 deploy/.env
  echo "Creado deploy/.env con claves nuevas."
fi

C="docker compose -f docker-compose.yaml -f deploy/docker-compose.vps.yaml --env-file deploy/.env"
$C pull
$C up -d
echo
echo "POSTEALO arrancando. En 2-3 minutos abre: https://$(grep ^POSTEALO_DOMAIN deploy/.env | cut -d= -f2)"
echo "Registros: docker logs -f postealo"
