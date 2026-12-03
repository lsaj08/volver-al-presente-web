#!/usr/bin/env bash
# B4: pruebas HTTP contra producción. Guarda las cabeceras completas de cada caso
# (todas las redirecciones incluidas) en evidence/http/<caso>.txt.
# Uso: bash docs/seo-audit/scripts/http-checks.sh [dominio] [host-azure]
# Ritmo: una solicitud por segundo como máximo.
set -u
D="${1:-psicomarcelazamora.com}"
AZ="${2:-witty-moss-0f5d2d410.1.azurestaticapps.net}"
OUT="$(cd "$(dirname "$0")/.." && pwd)/evidence/http"
mkdir -p "$OUT"
BROWSER_UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
GOOGLEBOT_UA="Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)"

# check <caso> <url> [cuerpo] [opciones de curl...]: sigue redirecciones e imprime un resumen.
check() {
  local name="$1" url="$2" body=/dev/null; shift 2
  if [ "${1:-}" = "cuerpo" ]; then body="$OUT/$name.body.txt"; shift; fi
  {
    echo "# GET $url"
    echo "# $(date -u +%FT%TZ)"
    curl -sS -L --max-redirs 5 --max-time 20 -A "$BROWSER_UA" --compressed \
      -D - -o "$body" "$@" \
      -w '\n# final=%{url_effective} status=%{http_code} redirects=%{num_redirects} http=%{http_version} bytes=%{size_download}\n' \
      "$url"
  } > "$OUT/$name.txt" 2>&1
  # Los nombres de las fotos de Psicositas incluyen el ID del archivo en Drive: no se guarda.
  sed -i -E 's#(psi-cositas-images/)[A-Za-z0-9_-]+-([0-9]+)#\1<ID-DRIVE>-\2#g' "$OUT/$name.txt"
  printf '%-28s %s\n' "$name" "$(tail -1 "$OUT/$name.txt" | sed 's/^# //')"
  sleep 1
}

check http-a-https            "http://$D/"
check http-www-raiz           "http://www.$D/"
check https-www-raiz          "https://www.$D/"
check https-www-ruta          "https://www.$D/sobre-mi"
check http-www-ruta           "http://www.$D/sobre-mi"
check azure-raiz              "https://$AZ/" cuerpo
check azure-ruta              "https://$AZ/sobre-mi"
check azure-robots            "https://$AZ/robots.txt" cuerpo
check preview-pr7             "https://witty-moss-0f5d2d410-7.eastus2.1.azurestaticapps.net/"
check ruta-sin-barra          "https://$D/sobre-mi"
check ruta-con-barra          "https://$D/sobre-mi/"
check ruta-index-html         "https://$D/sobre-mi/index.html" cuerpo
check raiz-index              "https://$D/index" cuerpo
check raiz-index-html         "https://$D/index.html" cuerpo
check pagina-404-directa      "https://$D/404.html"
check inexistente             "https://$D/esto-no-existe-12345" cuerpo
check inexistente-anidada     "https://$D/servicios/no-existe"
check asset-inexistente       "https://$D/assets/no-existe.js" cuerpo
check parametros-utm          "https://$D/sobre-mi?utm_source=x" cuerpo
check mayusculas              "https://$D/Sobre-Mi" cuerpo
check doble-barra             "https://$D//sobre-mi"
check robots                  "https://$D/robots.txt" cuerpo
check sitemap                 "https://$D/sitemap.xml" cuerpo
check home-navegador          "https://$D/" cuerpo
check home-googlebot          "https://$D/" cuerpo -A "$GOOGLEBOT_UA"
check favicon                 "https://$D/favicon.ico"
check manifest                "https://$D/site.webmanifest" cuerpo
check apple-touch-icon        "https://$D/apple-touch-icon.png"

# Recursos estáticos reales: se toman de la portada para revisar caché y compresión.
home="$OUT/home-navegador.body.txt"
js=$(grep -oE '/assets/index-[^"]+\.js' "$home" | head -1)
css=$(grep -oE '/assets/index-[^"]+\.css' "$home" | head -1)
og=$(grep -oE 'property="og:image" content="[^"]+' "$home" | head -1 | sed 's/.*content="//')
thumb=$(curl -sS --max-time 20 "https://$D/psi-cositas" | grep -oE '/psi-cositas-images/[^"]+-thumb\.webp' | head -1)
sleep 1
check asset-js                "https://$D$js"
check asset-css               "https://$D$css"
check og-image                "$og"
check psicositas-miniatura    "https://$D$thumb"

# Mismo HTML para un navegador y para Googlebot: descarta servir contenido distinto.
cmp -s "$OUT/home-navegador.body.txt" "$OUT/home-googlebot.body.txt" \
  && echo "home: HTML idéntico para navegador y Googlebot" \
  || echo "home: el HTML DIFIERE entre navegador y Googlebot"
