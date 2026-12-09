#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Findaid 아이콘·공유 카드(og.png 1200×630)를 만든다. 화면과 같은 팔레트, Pillow 만 사용.

실행: python3 scripts/make_og.py
"""
from __future__ import annotations

import pathlib

from PIL import Image, ImageDraw, ImageFont

ROOT = pathlib.Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets"

FONT_SANS = ["/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.otf", "/usr/share/fonts/truetype/nanum/NanumGothic.ttf"]
FONT_SANS_B = ["/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Bold.otf", "/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.otf", "/usr/share/fonts/truetype/nanum/NanumGothicBold.ttf"]
FONT_SERIF_B = ["/usr/share/fonts/pickle-hwp/NotoSerifCJKkr-Bold.otf", "/usr/share/fonts/pickle-hwp/NotoSerifCJKkr-Regular.otf", "/usr/share/fonts/truetype/nanum/NanumMyeongjoBold.ttf"]
FONT_MONO = ["/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"]

PAPER = (245, 242, 233)
CARD = (255, 253, 247)
INK = (22, 29, 47)
INK2 = (42, 51, 71)
MUT = (74, 83, 102)
FAINT = (95, 89, 76)
RULE = (215, 210, 196)
NAVY = (34, 48, 77)
SIGNAL = (161, 63, 38)
GREEN = (28, 92, 70)
AMBER = (125, 98, 8)
TRACK = (231, 226, 212)


def _font(paths, size):
    for p in paths:
        if pathlib.Path(p).exists():
            try:
                return ImageFont.truetype(p, size)
            except OSError:
                continue
    return ImageFont.load_default()


def sans(size):
    return _font(FONT_SANS, size)


def sans_b(size):
    return _font(FONT_SANS_B, size)


def serif_b(size):
    return _font(FONT_SERIF_B, size)


def mono(size):
    return _font(FONT_MONO, size)


SVG = (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Findaid">\n'
    '<rect width="64" height="64" rx="13" fill="#22304d"/>\n'
    '<rect x="14" y="12" width="22" height="28" rx="3" fill="#f6f3e9"/>\n'
    '<rect x="19" y="18" width="12" height="2.6" rx="1.3" fill="#8a8f9c"/>\n'
    '<rect x="19" y="24" width="9" height="2.6" rx="1.3" fill="#8a8f9c"/>\n'
    '<path d="M40 20v24M40 24h6M40 32h6M40 40h6" stroke="#a13f26" stroke-width="2.6" stroke-linecap="round"/>\n'
    '<circle cx="47" cy="24" r="3.4" fill="#a13f26"/>\n'
    '<circle cx="47" cy="32" r="3.4" fill="#a13f26"/>\n'
    '<circle cx="47" cy="40" r="3.4" fill="#a13f26"/>\n'
    "</svg>\n"
)


def icons() -> None:
    (ASSETS / "favicon.svg").write_text(SVG, encoding="utf-8")
    for size, name in [(32, "favicon-32.png"), (180, "apple-touch-icon.png"), (192, "icon-192.png"), (512, "icon-512.png")]:
        img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
        d = ImageDraw.Draw(img)
        s = size / 64
        d.rounded_rectangle([0, 0, size - 1, size - 1], radius=int(size * 13 / 64), fill=NAVY)
        d.rounded_rectangle([14 * s, 12 * s, 36 * s, 40 * s], radius=max(1, int(3 * s)), fill=(246, 243, 233))
        d.rectangle([19 * s, 18 * s, 31 * s, 20.6 * s], fill=(138, 143, 156))
        d.rectangle([19 * s, 24 * s, 28 * s, 26.6 * s], fill=(138, 143, 156))
        w = max(1, int(2.6 * s))
        d.line([40 * s, 20 * s, 40 * s, 44 * s], fill=SIGNAL, width=w)
        for y in (24, 32, 40):
            d.line([40 * s, y * s, 46 * s, y * s], fill=SIGNAL, width=w)
            d.ellipse([(44 * s, (y - 3.4) * s), (50.8 * s, (y + 3.4) * s)], fill=SIGNAL)
        img.save(ASSETS / name)


def og_card() -> None:
    W, H = 1200, 630
    img = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(img)
    for x in range(0, W, 40):
        d.line([x, 0, x, H], fill=(238, 234, 224), width=1)
    for y in range(0, H, 40):
        d.line([0, y, W, y], fill=(238, 234, 224), width=1)
    d.rectangle([0, 0, W, 10], fill=NAVY)

    d.rounded_rectangle([64, 54, 118, 108], radius=12, fill=NAVY)
    d.rounded_rectangle([76, 63, 99, 92], radius=3, fill=(246, 243, 233))
    d.rectangle([81, 70, 95, 73], fill=(138, 143, 156))
    d.line([104, 68, 104, 96], fill=SIGNAL, width=3)
    for y in (72, 82, 92):
        d.line([104, y, 110, y], fill=SIGNAL, width=3)
        d.ellipse([108, y - 3, 114, y + 3], fill=SIGNAL)
    d.text((136, 50), "Findaid", font=serif_b(40), fill=INK)
    d.text((138, 106), "다계층 목록 판정 · finding aid check", font=sans(17), fill=MUT)

    d.text((64, 168), "이 목록은 기록을", font=serif_b(50), fill=INK)
    d.text((64, 232), "찾아갈 수 있게 하는가", font=serif_b(50), fill=INK)
    d.text((64, 330), "계층·식별자·제목·연도·생산자·범위와 내용·접근조건·수량을", font=sans(21), fill=INK2)
    d.text((64, 366), "여덟 신호로 판정하고, 길이 끊긴 자리를 행 번호로 짚습니다.", font=sans(21), fill=INK2)

    d.rounded_rectangle([742, 128, 1142, 512], radius=18, fill=CARD, outline=RULE, width=2)
    d.text((770, 152), "표본 · 한빛기록관 지역 기록군", font=sans_b(19), fill=INK)
    d.rounded_rectangle([770, 188, 846, 266], radius=12, fill=(247, 230, 224), outline=SIGNAL, width=2)
    d.text((794, 206), "F", font=serif_b(40), fill=SIGNAL)
    d.text((866, 196), "58.6", font=serif_b(50), fill=NAVY)
    d.text((1004, 224), "/ 100", font=mono(21), fill=FAINT)

    bars = [(1, 0.85, "mid"), (2, 0.96, "ok"), (3, 0.95, "ok"), (4, 0.96, "ok"),
            (5, 0.97, "ok"), (6, 0.94, "ok"), (7, 0.82, "mid"), (8, 0.95, "ok")]
    y = 288
    for num, ratio, kind in bars:
        d.text((770, y - 1), f"{num:02d}", font=mono(13), fill=MUT)
        L, R = 806, 1108
        d.rounded_rectangle([L, y, R, y + 13], radius=5, fill=TRACK)
        col = SIGNAL if kind == "bad" else AMBER if kind == "mid" else GREEN
        d.rounded_rectangle([L, y, L + int((R - L) * min(1, ratio)), y + 13], radius=5, fill=col)
        y += 21
    d.text((770, 474), "29행 · 4계층 · 지적 29건 · 부모 없음 1", font=sans(15), fill=MUT)
    d.text((64, 536), "changgi.github.io/findaid · MIT · no server", font=mono(19), fill=MUT)
    img.save(ROOT / "og.png")


if __name__ == "__main__":
    icons()
    og_card()
    print("icons + og.png written")
