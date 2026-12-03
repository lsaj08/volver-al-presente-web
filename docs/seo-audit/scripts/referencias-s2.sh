#!/usr/bin/env bash
# Sesión 2: verifica que cada fuente citada en 10 a 22 responda y contenga el término esperado.
# 1 solicitud por segundo. Salida: docs/seo-audit/evidence/sesion-2/referencias-s2.log
# Uso: bash docs/seo-audit/scripts/referencias-s2.sh | tee docs/seo-audit/evidence/sesion-2/referencias-s2.log
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36"
check() { # url  patrón(ERE, sin distinguir mayúsculas)
  local body code
  body=$(curl -sL --compressed -A "$UA" -H "Accept-Language: es-CR,es;q=0.9,en;q=0.8" --max-time 40 -w '\n%{http_code}' "$1")
  code=${body##*$'\n'}; body=${body%$'\n'*}
  if [ "$code" = 200 ] && printf '%s' "$body" | tr -d '\0' | grep -qiE "$2"; then echo "OK   $code  $1  [$2]";
  elif [ "$code" = 200 ]; then echo "SIN-TÉRMINO $code  $1  [$2]";
  else echo "FALLA $code  $1"; fi
  sleep 1
}
echo "# referencias-s2 $(date -u +%Y-%m-%dT%H:%MZ)"
check https://developers.google.com/search/updates?hl=en "Deprecating the FAQ rich result feature"
check https://developers.google.com/search/updates?hl=en "only appear on desktop"
check https://developers.google.com/search/docs/fundamentals/ai-optimization-guide "llms\.txt"
check https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag "max-snippet"
check https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=en "byline|Who (created the content)"
check https://developers.google.com/search/docs/appearance/structured-data/profile-page "mainEntity"
check https://developers.google.com/search/docs/appearance/structured-data/organization "MedicalOrganization|subtype"
check https://developers.google.com/search/docs/appearance/structured-data/local-business "openingHoursSpecification"
check https://developers.google.com/search/docs/appearance/structured-data/breadcrumb?hl=en "desktop"
check https://developers.google.com/search/docs/appearance/structured-data/review-snippet "self-serving"
check https://developers.google.com/search/docs/appearance/site-names "alternateName"
check https://developers.google.com/search/docs/appearance/structured-data/sd-policies?hl=en "visible|hidden"
check https://developers.google.com/search/docs/essentials/spam-policies "doorway"
check https://support.google.com/business/answer/3038177?hl=en "co-?working"
check https://support.google.com/contributionpolicy/answer/7400114 "incentiv|Fake engagement"
check https://support.google.com/analytics/answer/6366371 "personally identifiable|PII"
check https://www.who.int/publications/i/item/9789240076846 "media professionals"
check https://www.who.int/news-room/fact-sheets/detail/anxiety-disorders "anxiety"
check https://www.who.int/news-room/fact-sheets/detail/depression "depress"
check https://www.who.int/news-room/fact-sheets/detail/post-traumatic-stress-disorder "post-traumatic"
check https://www.nice.org.uk/guidance/ng222 "Depression in adults"
check https://www.nice.org.uk/guidance/ng116 "Post-traumatic stress disorder"
check https://www.nice.org.uk/guidance/ng69 "Eating disorders"
check https://www.archivonacional.go.cr/web/normativa/ley8968.docx "word|xml|PK"
check https://obs.ucr.ac.cr/wp-content/uploads/2026/08/Directorio-agosto-2026.pdf "PDF"
check https://psicologiacr.com/actualiza-tu-agenda-aqui-estoy-ahora-es-800-aqestoy-800-273-7869/ "AQESTOY|273-7869"
check https://psicologiacr.com/wp-content/uploads/2017/05/RE-F-002_Codigo_de_etica_CPPCR.pdf "PDF"
check https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=en "E-E-A-T itself isn"
check https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=en "Your Money or Your Life"
check https://developers.google.com/search/docs/essentials/spam-policies "link spam"
check https://developers.google.com/search/docs/essentials/spam-policies "scaled content abuse"
check https://developers.google.com/search/docs/appearance/title-link?hl=en "unique"
check https://developers.google.com/search/docs/appearance/publication-dates?hl=en "dateModified"
check https://developers.google.com/search/docs/appearance/structured-data/article?hl=en "author"
check https://support.google.com/webmasters/answer/9008080?hl=en "DNS"
check https://support.google.com/webmasters/answer/7576553?hl=en "export"
check https://support.google.com/webmasters/answer/9049606?hl=en "links"
check https://support.google.com/webmasters/answer/9205520?hl=en "Core Web Vitals"
check https://support.google.com/business/answer/7249669?hl=en "categor"
check https://support.google.com/business/answer/3474122?hl=en "review"
