#!/usr/bin/env bash
set -e

MEILI_PORT=${MEILI_PORT:-7700}
MEILI_MASTER_KEY=${MEILI_MASTER_KEY:-"$(openssl rand -hex 16)"}
MEILI_VERSION=${MEILI_VERSION:-latest}

echo "Starting Meilisearch on port $MEILI_PORT..."
docker run -d --name meili-lite \
  -p ${MEILI_PORT}:7700 \
  -e MEILI_MASTER_KEY=${MEILI_MASTER_KEY} \
  getmeili/meilisearch:${MEILI_VERSION}

echo "Waiting for Meilisearch to be healthy..."
for i in {1..30}; do
  if curl -s -f "http://localhost:${MEILI_PORT}/health" >/dev/null; then
    echo "Meilisearch is up"
    break
  fi
  sleep 1
done

echo "Creating index 'posts'..."
curl -s -X POST "http://localhost:${MEILI_PORT}/indexes" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${MEILI_MASTER_KEY}" \
  -d '{"uid":"posts","primaryKey":"id"}' || true

echo "Configuring settings..."
curl -s -X PATCH "http://localhost:${MEILI_PORT}/indexes/posts/settings" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${MEILI_MASTER_KEY}" \
  -d '{
    "searchableAttributes":["title","content","tags"],
    "displayedAttributes":["id","title","content","url","date","tags"],
    "filterableAttributes":["tags","date"],
    "sortableAttributes":["date"]
  }'

echo "Export environment variables:"
echo "export MEILI_HOST=http://localhost:${MEILI_PORT}"
echo "export MEILI_MASTER_KEY=${MEILI_MASTER_KEY}"
echo "export MEILI_API_KEY=${MEILI_MASTER_KEY}"
