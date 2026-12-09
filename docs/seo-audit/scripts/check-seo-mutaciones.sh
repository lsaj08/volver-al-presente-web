#!/usr/bin/env bash
# B10/B11: ¿scripts/check-seo.mjs da PASS con un HTML roto? Copia dist, dist-ssr y check-seo.mjs
# a una carpeta temporal dentro de docs/seo-audit (así `react` se resuelve desde node_modules de
# la raíz), aplica una mutación por corrida y anota si check-seo falla (detecta) o pasa (no detecta).
# No toca dist/ ni el código de la app. La carpeta temporal se borra al terminar.
# Uso (desde la raíz, después de `npm run build`): bash docs/seo-audit/scripts/check-seo-mutaciones.sh
set -u
ROOT="$(cd "$(dirname "$0")/../../.." && pwd)"
WORK="$ROOT/docs/seo-audit/.tmp-mutaciones"
trap 'rm -rf "$WORK"' EXIT

prepare() {
  rm -rf "$WORK" && mkdir -p "$WORK/scripts"
  cp -r "$ROOT/dist" "$ROOT/dist-ssr" "$WORK/"
  cp "$ROOT/scripts/check-seo.mjs" "$ROOT/scripts/seo.config.mjs" "$WORK/scripts/"
}

# run <nombre> <descripción> <comando que muta $WORK/dist>
run() {
  prepare
  (cd "$WORK" && eval "$3")
  # Control de la mutación: cuántos archivos de dist cambió (0 solo en la corrida base).
  changed=$(diff -rq "$ROOT/dist" "$WORK/dist" | wc -l)
  if out=$(node "$WORK/scripts/check-seo.mjs" 2>&1); then verdict="PASS (no lo detecta)"; else verdict="FAIL (lo detecta)"; fi
  printf '%-22s %-24s %s [archivos cambiados: %s]\n' "$1" "$verdict" "$2" "$changed"
  printf '    %s\n' "$(printf '%s' "$out" | grep -m1 -E '✗|AssertionError|SEO verificado|Error' | cut -c1-150)"
}

page=dist/sobre-mi/index.html
run base "sin mutación (control)" "true"
run control-falla "canonical eliminado de /sobre-mi (control: debe fallar)" \
  "sed -i -E 's#<link rel=\"canonical\"[^>]*>##' $page"
run noindex-extra "meta robots noindex añadido a /sobre-mi" \
  "sed -i 's#</head>#<meta name=\"robots\" content=\"noindex\" /></head>#' $page"
run cuerpo-vacio "/sobre-mi sin contenido: solo head, H1 y el script de seguimiento" \
  "node -e 'const fs=require(\"fs\");const h=fs.readFileSync(\"$page\",\"utf8\");const t=(h.match(/<script[^>]*data-tracking-id[^>]*><\/script>/)||[\"\"])[0];const cut=h.indexOf(\"</h1>\")+5;fs.writeFileSync(\"$page\",h.slice(0,cut).replace(t,\"\")+t+\"</main></div></body></html>\")'"
# Se añade el tipo al nodo WebSite: sigue siendo válido cuando se corrija "Psychologist" (SEO-T-002).
run tipo-desconocido "@type inventado añadido al nodo WebSite" \
  "sed -i 's#\"@type\":\"WebSite\"#\"@type\":[\"WebSite\",\"TipoQueNoExiste\"]#' $page"
run lastmod-falso "lastmod 1999-01-01 en todo el sitemap" \
  "sed -i -E 's#</loc>#</loc><lastmod>1999-01-01</lastmod>#g' dist/sitemap.xml"
run sin-migas "BreadcrumbList eliminado de /sobre-mi" \
  "sed -i -E 's#<script id=\"page-schema\"[^<]*</script>##' $page"
run lazy-en-lcp "retrato de /sobre-mi con loading=lazy" \
  "sed -i 's#class=\"aboutHero__photo\"#class=\"aboutHero__photo\" loading=\"lazy\"#' $page"
