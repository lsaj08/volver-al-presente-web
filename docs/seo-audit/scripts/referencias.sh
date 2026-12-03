#!/usr/bin/env bash
# Registra qué documentación oficial se consultó para respaldar los hallazgos: descarga cada página
# (1 solicitud por segundo) y anota el código HTTP y si contiene el término que respalda la cita.
# No guarda el contenido de las páginas.
# Uso: bash docs/seo-audit/scripts/referencias.sh > docs/seo-audit/evidence/logs/referencias.log
set -u
check() {
  local url="$1" term="$2" body code found
  body=$(mktemp)
  code=$(curl -sS -L --max-time 30 --compressed -A "Mozilla/5.0 (seo-audit referencias)" -o "$body" -w '%{http_code}' "$url")
  if grep -qiF -- "$term" "$body"; then found="sí"; else found="NO"; fi
  printf '%s | HTTP %s | término "%s": %s\n' "$url" "$code" "$term" "$found"
  rm -f "$body"
  sleep 1
}
echo "# $(date -u +%FT%TZ)"
check "https://developers.google.com/search/docs/appearance/structured-data/local-business" "openingHoursSpecification"
check "https://developers.google.com/search/docs/appearance/structured-data/breadcrumb" "itemListElement"
check "https://developers.google.com/search/docs/appearance/structured-data/organization" "112x112"
check "https://developers.google.com/search/docs/appearance/site-names" "alternateName"
check "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap" "lastmod"
check "https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading" "canonical"
check "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics" "noindex"
check "https://developers.google.com/search/docs/appearance/google-images" "alt"
check "https://developers.google.com/search/docs/appearance/core-web-vitals" "Largest Contentful Paint"
check "https://web.dev/articles/vitals" "2.5 seconds"
check "https://web.dev/articles/lcp-lazy-loading" "lazy"
check "https://developers.google.com/speed/docs/insights/v5/about" "Chrome User Experience Report"
check "https://developers.google.com/search/blog/2024/12/crawling-december-caching" "ETag"
check "https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows" "start of every hour"
check "https://learn.microsoft.com/en-us/azure/static-web-apps/configuration" "trailingSlash"
check "https://schema.org/version/latest/schemaorg-current-https.jsonld" "schema:MedicalBusiness"
check "https://developers.google.com/workspace/drive/api/reference/rest/v3/files" "monotonically increasing version number"
