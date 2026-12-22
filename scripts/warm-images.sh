#!/bin/sh
# Pre-generate every optimised image (AVIF + WebP, all srcset widths) for every
# page in the sitemap, so no visitor waits for the first conversion after a deploy.
# Runs ON the server: sh warm-images.sh [base]   (default http://127.0.0.1:3002)
BASE=${1:-http://127.0.0.1:3002}
TMP=$(mktemp)
curl -s "$BASE/sitemap.xml" | grep -o '<loc>[^<]*</loc>' | sed 's#<loc>https://www.moh.si##;s#</loc>##' | grep -v '^/img/' | while read -r p; do
  curl -s "$BASE$p" | grep -o '/_next/image/?url=[^" ,]*' | sed 's/&amp;/\&/g'
done | sort -u > "$TMP"
N=$(wc -l < "$TMP"); i=0; t0=$(date +%s)
while read -r u; do
  curl -s -o /dev/null -H 'Accept: image/avif,image/webp,*/*' "$BASE$u"
  curl -s -o /dev/null -H 'Accept: image/webp,*/*' "$BASE$u"
  i=$((i+1))
done < "$TMP"
echo "warmed $i/$N image URLs in $(( $(date +%s) - t0 ))s"
rm -f "$TMP"
