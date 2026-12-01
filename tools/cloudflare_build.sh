#!/bin/sh
# «Ертегілер әлемі» — Cloudflare Pages-те құрастыру:
#   Build command:           sh tools/cloudflare_build.sh
#   Build output directory:  dist
# 1) Айгүл мен Дәулеттің дауыстарын жасайды (edge-tts), 2) сайтты dist/ қалтасына жинайды.

echo "== edge-tts орнату =="
python3 -m pip install --quiet --upgrade edge-tts || python3 -m pip install --quiet --break-system-packages edge-tts || echo "edge-tts орнатылмады"

echo "== Қазақша дауыстарды жасау (Айгүл, Дәулет) =="
python3 tools/make_audio.py --jobs 8 --max-minutes 15 || echo "Дауыстар толық жасалмады — сайт бәрібір жарияланады"

echo "== Сайтты dist/ қалтасына жинау =="
rm -rf dist
mkdir dist
cp -r index.html sw.js manifest.webmanifest css js img audio dist/
echo "Дайын: $(find dist -type f | wc -l) файл, $(du -sh dist | cut -f1)"
