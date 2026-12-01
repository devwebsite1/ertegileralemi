#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
«Ертегілер әлемі» — барлық ертегілер мен сөздерді дыбыстау.

Microsoft-тың қазақ тіліндегі нейрондық дауыстары қолданылады:
    f  →  kk-KZ-AigulNeural  (Айгүл, қыз дауысы)
    m  →  kk-KZ-DauletNeural (Дәулет, ұл дауысы)

Қолдану:
    pip install edge-tts
    python3 tools/make_audio.py            # жетпейтін файлдарды жасайды
    python3 tools/make_audio.py --voice f  # тек Айгүлдің дауысы
    python3 tools/make_audio.py --clean    # керек емес ескі файлдарды өшіреді

Нәтиже: audio/f/*.mp3, audio/m/*.mp3 және audio/manifest.js
ffmpeg болса, файлдардың басы мен соңындағы үнсіздік қиылып, көлемі кішірейеді.
"""
import argparse
import asyncio
import json
import os
import random
import re
import shutil
import subprocess
import sys
import time
import unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO = os.path.join(ROOT, "audio")
VOICES = {"f": "kk-KZ-AigulNeural", "m": "kk-KZ-DauletNeural"}
RATE = "-8%"


# ── мәтінді қалыпқа келтіру және хэш (js/core.js-тегі EA.hash-пен бірдей) ──
def norm(text):
    return " ".join(unicodedata.normalize("NFC", text).split())


def text_hash(text):
    data = norm(text).encode("utf-8")
    h1 = 0x811C9DC5
    h2 = 5381
    for b in data:
        h1 ^= b
        h1 = (h1 * 0x01000193) & 0xFFFFFFFF
        h2 = ((h2 * 33) + b) & 0xFFFFFFFF
    return "%08x%08x" % (h1, h2)


def load_data():
    path = os.path.join(ROOT, "js", "data.js")
    with open(path, encoding="utf-8") as f:
        src = f.read().strip()
    start = src.index("{")
    end = src.rindex("}")
    return json.loads(src[start:end + 1])


# ── дыбысталатын мәтіндерді жинау ──
def collect(d):
    narr = []   # екі дауыспен (ертегілер, құрастырушы)
    owl = []    # тек Айгүл (Пингвин: тапсырмалар, жаттығулар, көмекші)

    for s in d["stories"]:
        narr.append("%s. %s." % (s["t"], s["src"]))
        narr.extend(p["t"] for p in s["pages"])
        narr.append(s["moral"])
        owl.extend(q["q"] for q in s["qs"])
        owl.extend(o[1] for q in s["qs"] for o in q["o"])
        owl.extend(t[0] for t in s["tf"])
        owl.extend(o[1] for o in s["order"])
        owl.extend(m[1] for m in s["match"])
        for ic in s["chars"]["ok"] + s["chars"]["no"]:
            if ic in d["names"]:
                owl.append(d["names"][ic])

    g = d["gen"]
    fx = g["fixed"]
    narr.extend([fx["open3"], fx["end2"], fx["end3"]])
    for h in g["heroes"]:
        narr.extend([h["i1"], h["i2"], h["i3"], h["t3"]])
        narr.append(fx["f1"].replace("{n}", h["n"]))
        narr.append(fx["f2"].replace("{n}", h["n"]))
        narr.append(fx["f3"].replace("{d}", h["d"]))
        owl.append(h["n"])
    for p in g["places"]:
        narr.extend([p["p1"], p["p2"], p["d2"], p["p3"], p["d3"]])
        owl.append(p["n"])
    for t in g["themes"]:
        for key in ("s1", "s2", "s3"):
            narr.extend(x[1] for x in t[key])
        owl.append(t["n"])

    narr.append(d["say"]["voice_m"])
    if d.get("lullaby"):
        narr.append(d["lullaby"]["t"])
        narr.extend(d["lullaby"]["lines"])
    owl.extend(d["say"].values())
    owl.extend(d["names"].values())
    owl.extend(d.get("labels", []))
    owl.extend(s["t"] for s in d["stories"])
    owl.extend(a["d"] for a in d["ages"])
    owl.extend(d["praise"])
    owl.extend(d["tryagain"])
    for b in d["badges"]:
        owl.append("Жаңа марапат: %s!" % b["n"])
    for snd in d["sounds"]:
        owl.extend([snd["l"] + " дыбысы", snd["tip"], snd["syl"], snd["tw"]])
        owl.extend(w[1] for w in snd["words"])
    for cat in d["vocab"]:
        owl.append(cat["n"])
        owl.extend(w[1] for w in cat["w"])
    for o in d["opp"]:
        for w in (o[1], o[3]):
            owl.append(w)
            owl.append("«%s» сөзінің қарама-қарсысын тап." % w)
    for k in d["kb"]:
        a = k["a"]
        owl.extend(a if isinstance(a, list) else [a])

    def uniq(seq):
        seen, out = set(), []
        for t in seq:
            t = norm(t)
            if t and t not in seen:
                seen.add(t)
                out.append(t)
        return out

    narr = uniq(narr)
    return {"f": uniq(narr + owl), "m": narr}


# ── ffmpeg арқылы өңдеу ──
FFMPEG = shutil.which("ffmpeg")
TRIM = ("silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.08,"
        "areverse,silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.12,areverse")


def post_process(raw, final):
    if FFMPEG:
        cmd = [FFMPEG, "-y", "-loglevel", "error", "-i", raw, "-af", TRIM,
               "-ac", "1", "-ar", "24000", "-codec:a", "libmp3lame", "-q:a", "6", final]
        try:
            subprocess.run(cmd, check=True, timeout=60)
            if os.path.getsize(final) > 800:
                os.remove(raw)
                return
        except Exception as e:  # ffmpeg қатесі болса, түпнұсқаны қалдырамыз
            print("  ffmpeg:", e)
    os.replace(raw, final)


DEADLINE = None  # уақыт шегі (Cloudflare-да құрастыру 20 минутпен шектелген)


async def synth_one(edge_tts, text, voice_key, path, sem, stats):
    raw = path + ".part"
    async with sem:
        if DEADLINE and time.time() > DEADLINE:
            stats["skip"] += 1
            return
        for attempt in range(7):
            try:
                com = edge_tts.Communicate(text, VOICES[voice_key], rate=RATE)
                await com.save(raw)
                if os.path.getsize(raw) < 600:
                    raise RuntimeError("бос аудио")
                post_process(raw, path)
                stats["ok"] += 1
                done = stats["ok"] + stats["fail"]
                if done % 25 == 0 or done == stats["total"]:
                    print("  %d/%d дайын..." % (done, stats["total"]), flush=True)
                await asyncio.sleep(random.uniform(0.05, 0.25))
                return
            except Exception as e:
                wait = min(60, 2 ** attempt + random.random())
                if attempt == 6:
                    print("  ✗ болмады (%s): %s — %s" % (voice_key, text[:50], e))
                    stats["fail"] += 1
                    if os.path.exists(raw):
                        os.remove(raw)
                    return
                await asyncio.sleep(wait)


def write_manifest(units):
    have = {}
    total = 0
    for v in VOICES:
        folder = os.path.join(AUDIO, v)
        hs = []
        for t in units.get(v, []):
            h = text_hash(t)
            p = os.path.join(folder, h + ".mp3")
            if os.path.exists(p):
                hs.append(h)
                total += os.path.getsize(p)
        have[v] = ",".join(sorted(hs))
    obj = {"v": 1, "voices": VOICES, "built": time.strftime("%Y-%m-%d %H:%M"),
           "f": have.get("f", ""), "m": have.get("m", "")}
    with open(os.path.join(AUDIO, "manifest.js"), "w", encoding="utf-8") as f:
        f.write("window.EA_AUDIO = " + json.dumps(obj, ensure_ascii=False) + ";\n")
    return total


async def main():
    ap = argparse.ArgumentParser(description="Ертегілер әлемі — дыбыстау")
    ap.add_argument("--voice", choices=["f", "m", "all"], default="all")
    ap.add_argument("--clean", action="store_true", help="керек емес файлдарды өшіру")
    ap.add_argument("--force", action="store_true", help="барлығын қайта жасау")
    ap.add_argument("--jobs", type=int, default=4)
    ap.add_argument("--list", action="store_true", help="тек санын көрсету")
    ap.add_argument("--max-minutes", type=float, default=0, help="осы уақыттан кейін жаңа файл бастамау")
    args = ap.parse_args()
    global DEADLINE
    if args.max_minutes:
        DEADLINE = time.time() + args.max_minutes * 60

    data = load_data()
    units = collect(data)
    voices = ["f", "m"] if args.voice == "all" else [args.voice]
    for v in VOICES:
        os.makedirs(os.path.join(AUDIO, v), exist_ok=True)

    print("Дыбысталатын мәтіндер: Айгүл — %d, Дәулет — %d" % (len(units["f"]), len(units["m"])))
    if args.list:
        return

    if args.clean:
        for v in VOICES:
            keep = {text_hash(t) + ".mp3" for t in units[v]}
            folder = os.path.join(AUDIO, v)
            for name in os.listdir(folder):
                if name.endswith(".mp3") and name not in keep:
                    os.remove(os.path.join(folder, name))

    todo = []
    for v in voices:
        for t in units[v]:
            p = os.path.join(AUDIO, v, text_hash(t) + ".mp3")
            if args.force or not os.path.exists(p):
                todo.append((t, v, p))

    if todo:
        try:
            import edge_tts
        except ImportError:
            print("edge-tts орнатылмаған. Орнату:  pip install edge-tts")
            sys.exit(1)
        print("Жасалатын файлдар: %d (ffmpeg: %s)" % (len(todo), "бар" if FFMPEG else "жоқ"))
        sem = asyncio.Semaphore(max(1, args.jobs))
        stats = {"ok": 0, "fail": 0, "skip": 0, "total": len(todo)}
        await asyncio.gather(*(synth_one(edge_tts, t, v, p, sem, stats) for t, v, p in todo))
        print("Дайын: %d, қате: %d, уақыт жетпей қалғаны: %d" % (stats["ok"], stats["fail"], stats["skip"]))
    else:
        print("Барлық файл бұрыннан бар.")

    total = write_manifest(units)
    print("audio/manifest.js жазылды. Аудионың жалпы көлемі: %.1f МБ" % (total / 1048576.0))


if __name__ == "__main__":
    asyncio.run(main())
