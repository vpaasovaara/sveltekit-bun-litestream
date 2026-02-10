#!/usr/bin/env sh
set -eu

DB_PATH="${DB_PATH:-/data}"

echo "INFO: Varmistetaan tietokantahakemisto..."
mkdir -p "$DB_PATH"

echo "INFO: Palautetaan tietokanta jos se puuttuu..."
litestream restore \
  -config /etc/litestream.yaml \
  -if-db-not-exists \
  -if-replica-exists \
  "$DB_PATH/sqlite.db"

echo "INFO: Käynnistetään sovellus Litestreamin avulla..."
exec litestream replicate \
  -config /etc/litestream.yaml \
  -exec "bun run -b start"
