#!/usr/bin/env python3
"""Gộp src/ thành một file index.html chạy được khi bấm đúp, không cần mạng."""
import base64, pathlib
S = pathlib.Path(__file__).parent / 'src'
b64 = lambda p: base64.b64encode(p.read_bytes()).decode()
VI = 'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB'
LA = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD'
faces = [('Be Vietnam Pro', 'be-vietnam-pro', w, w) for w in ('500', '700', '800')]
faces += [('Montserrat', 'montserrat', 'wght', '100 900'), ('Oswald', 'oswald', 'wght', '200 700'), ('Lora', 'lora', 'wght', '400 700')]
css = ''.join(
    f'@font-face{{font-family:"{n}";font-weight:{w};font-display:swap;unicode-range:{r};'
    f'src:url(data:font/woff2;base64,{b64(S / "fonts" / f"{f}-{s}-{k}-normal.woff2")}) format("woff2")}}\n'
    for n, f, k, w in faces for s, r in (('vietnamese', VI), ('latin', LA)))
h = (S / 'trang.html').read_text()
for k, v in {'/*FONTS*/': css, '/*LOGO*/': 'data:image/png;base64,' + b64(S / 'img/logo-splux.png'),
             '/*GOIY*/': (S / 'goi-y.js').read_text(), '/*VE*/': (S / 've.js').read_text(), '/*APP*/': (S / 'app.js').read_text()}.items():
    assert h.count(k) == 1, k
    h = h.replace(k, v)
out = S.parent / 'index.html'
out.write_text(h)
print(out, f'{out.stat().st_size // 1024} KB')
