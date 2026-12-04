#!/usr/bin/env python3
"""Generator miniatur produktu dla publigo.pl (warianty A i B).

Uruchomienie z katalogu repo:
    python3 marketing/publigo/zrodla/build-miniatury.py

Wymaga: Google Chrome (render headless) i sips (macOS).
Wynik lezy w marketing/publigo/.
"""
import base64, pathlib, subprocess, sys, tempfile

REPO = pathlib.Path(__file__).resolve().parents[3]
IMG = REPO / 'public' / 'images'
OUT = REPO / 'marketing' / 'publigo'
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

here = pathlib.Path(tempfile.mkdtemp(prefix='miniatury-'))

# Portret przycinamy do kwadratu, zeby obie twarze zmiescily sie w obreczy.
portret_kwadrat = here / 'portret-kwadrat.jpg'
subprocess.run(['sips', '-c', '980', '980', '--cropOffset', '60', '300',
                str(IMG / 'ula-i-krzysiek-portret.jpg'), '--out', str(portret_kwadrat)],
               check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

b64 = lambda p: base64.b64encode(pathlib.Path(p).read_bytes()).decode()
okladka = b64(IMG / 'okladka-przewodnik.jpg')
portret = b64(portret_kwadrat)
PILL = "Przewodnik + 5 bonusów"

CSS = """
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:800px;height:450px;overflow:hidden}
body{
  font-family:'Montserrat',sans-serif;
  background:#FDFCF8;
  position:relative;
}
/* Rozowa poswiata po prawej, jak na okladce */
.glow{
  position:absolute; right:-215px; top:-150px;
  width:780px; height:780px; border-radius:50%;
  background:radial-gradient(circle at 50% 50%,
      rgba(250,228,235,.95) 0%,
      rgba(250,228,235,.62) 42%,
      rgba(250,228,235,0) 68%);
}
.bar{position:absolute;left:0;right:0;top:0;height:8px;background:#AC1644}
.wrap{position:absolute;inset:0;padding:52px 0 0 48px}

.eyebrow{
  display:flex; align-items:center; gap:9px;
  font-size:11px; font-weight:700; letter-spacing:.17em;
  color:#AC1644; text-transform:uppercase;
}
.eyebrow i{width:7px;height:7px;border-radius:50%;background:#AC1644;display:block}

h1{
  font-family:'Playfair Display',Georgia,serif;
  font-weight:700; font-size:47px; line-height:1.07;
  color:#2A3152; margin-top:22px; letter-spacing:-.01em;
}
h1 em{font-style:italic;color:#AC1644;display:block}

.sub{
  font-family:'Playfair Display',Georgia,serif;
  font-style:italic; font-weight:600; font-size:17.5px;
  color:#2A3152; margin-top:18px;
}

.pill{
  display:inline-block; margin-top:20px;
  background:#C1C793; color:#2A3152;
  font-size:14px; font-weight:600;
  padding:9px 18px; border-radius:999px;
}

.rule{width:44px;height:3px;background:#AC1644;margin-top:26px;border-radius:2px}

.by{margin-top:14px;display:flex;align-items:center;gap:13px}
.by .name{font-size:14.5px;font-weight:700;color:#2A3152;line-height:1.35}
.by .url{font-size:13px;font-weight:500;color:#6B7183}

.avatar{
  width:52px;height:52px;border-radius:50%;flex:none;
  background-image:url(data:image/jpeg;base64,__PORTRET__);
  background-size:cover; background-position:center 42%;
  box-shadow:0 0 0 3px #FDFCF8, 0 0 0 5px #F38080;
}

/* Makieta ksiazki: perspektywa + grzbiet jako lewa krawedz */
.book{
  position:absolute; right:94px; top:48px;
  height:348px; aspect-ratio:1726/2590;
  transform:perspective(1500px) rotateY(-14deg) rotate(.6deg);
  transform-origin:right center;
  border-left:9px solid #AC1644;
  border-right:2px solid #EDEAE0;
  box-shadow:0 26px 48px -16px rgba(42,49,82,.42), 0 6px 14px -6px rgba(42,49,82,.22);
  background:#fff;
}
.book img{display:block;width:100%;height:100%;object-fit:cover}
"""

HTML = """<!DOCTYPE html>
<html lang="pl"><head><meta charset="utf-8"><style>__CSS__</style></head>
<body>
  <div class="glow"></div>
  <div class="bar"></div>
  <div class="wrap">
    <div class="eyebrow"><i></i>Wiedza + 24 dni praktyki</div>
    <h1>24 dni do<br>większej<em>bliskości</em></h1>
    <div class="sub">Praktyczny przewodnik po bliskości dla par</div>
    <div class="pill">__PILL__</div>
    __TAIL__
  </div>
  <div class="book"><img src="data:image/jpeg;base64,__OKLADKA__" alt=""></div>
</body></html>
"""

TAIL_A = """<div class="rule"></div>
    <div class="by">
      <div>
        <div class="name">Urszula i Krzysztof Głowaccy</div>
      </div>
      <div class="url">szczesliwi-razem.pl</div>
    </div>"""

TAIL_B = """<div class="by" style="margin-top:30px">
      <div class="avatar"></div>
      <div>
        <div class="name">Urszula i Krzysztof Głowaccy</div>
        <div class="url">szczesliwi-razem.pl</div>
      </div>
    </div>"""

for variant, tail in (('a', TAIL_A), ('b', TAIL_B)):
    css = CSS.replace('__PORTRET__', portret)
    html = (HTML
            .replace('__CSS__', css)
            .replace('__PILL__', PILL)
            .replace('__TAIL__', tail)
            .replace('__OKLADKA__', okladka))
    out = here / f'miniatura-{variant}.html'
    out.write_text(html)


# ---------- render + eksport ----------
OUT.mkdir(parents=True, exist_ok=True)
for variant in ('a', 'b'):
    page = here / f'miniatura-{variant}.html'
    big = OUT / f'miniatura-{variant}-1600x900.png'
    small = OUT / f'miniatura-{variant}-800x450.png'
    jpg = OUT / f'miniatura-{variant}-800x450.jpg'
    subprocess.run([CHROME, '--headless', '--disable-gpu', '--hide-scrollbars',
                    '--force-device-scale-factor=2', '--window-size=800,450',
                    f'--screenshot={big}', page.as_uri()],
                   check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    subprocess.run(['sips', '-z', '450', '800', str(big), '--out', str(small)],
                   check=True, stdout=subprocess.DEVNULL)
    subprocess.run(['sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '88',
                    str(small), '--out', str(jpg)], check=True, stdout=subprocess.DEVNULL)
    print(f'{big.name}, {small.name}, {jpg.name}')
