"""서아 · 건우 보관함 홈 화면 아이콘 생성 (따뜻한 코랄 + 흰 재생 버튼)."""
from PIL import Image, ImageDraw, ImageFilter
import os

OUT = os.path.join(os.path.dirname(__file__), "..", "assets")
os.makedirs(OUT, exist_ok=True)

S = 1024  # 마스터 크기


def gradient(size, c1, c2):
    img = Image.new("RGB", (size, size))
    px = img.load()
    for y in range(size):
        t = y / (size - 1)
        r = int(c1[0] * (1 - t) + c2[0] * t)
        g = int(c1[1] * (1 - t) + c2[1] * t)
        b = int(c1[2] * (1 - t) + c2[2] * t)
        for x in range(size):
            px[x, y] = (r, g, b)
    return img


def make_master():
    img = gradient(S, (255, 182, 142), (242, 92, 84)).convert("RGBA")

    # 부드러운 하이라이트 (왼쪽 위)
    glow = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse((-S * 0.25, -S * 0.30, S * 0.55, S * 0.50), fill=(255, 255, 255, 55))
    glow = glow.filter(ImageFilter.GaussianBlur(S * 0.07))
    img = Image.alpha_composite(img, glow)

    # 아래쪽 은은한 겹 (깊이감)
    shade = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    sd = ImageDraw.Draw(shade)
    sd.ellipse((S * 0.35, S * 0.62, S * 1.25, S * 1.35), fill=(160, 30, 30, 46))
    shade = shade.filter(ImageFilter.GaussianBlur(S * 0.09))
    img = Image.alpha_composite(img, shade)

    # 흰 원 + 그림자
    cx, cy, rad = S * 0.5, S * 0.5, S * 0.285
    shadow = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    sd2 = ImageDraw.Draw(shadow)
    sd2.ellipse((cx - rad, cy - rad + S * 0.03, cx + rad, cy + rad + S * 0.03), fill=(120, 30, 20, 80))
    shadow = shadow.filter(ImageFilter.GaussianBlur(S * 0.025))
    img = Image.alpha_composite(img, shadow)

    layer = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    d.ellipse((cx - rad, cy - rad, cx + rad, cy + rad), fill=(255, 255, 255, 250))
    # 재생 삼각형 (살짝 오른쪽으로 시각 보정)
    r2 = rad * 0.50
    tx = cx + rad * 0.07
    pts = [
        (tx - r2 * 0.72, cy - r2 * 0.92),
        (tx - r2 * 0.72, cy + r2 * 0.92),
        (tx + r2 * 1.00, cy),
    ]
    d.polygon(pts, fill=(242, 92, 84, 255))
    # 둥근 모서리 느낌
    d.ellipse((pts[0][0] - r2 * 0.10, pts[0][1] - r2 * 0.10, pts[0][0] + r2 * 0.10, pts[0][1] + r2 * 0.10), fill=(242, 92, 84, 255))
    d.ellipse((pts[1][0] - r2 * 0.10, pts[1][1] - r2 * 0.10, pts[1][0] + r2 * 0.10, pts[1][1] + r2 * 0.10), fill=(242, 92, 84, 255))
    img = Image.alpha_composite(img, layer)

    # 작은 반짝이 점 두 개
    deco = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    dd = ImageDraw.Draw(deco)
    dd.ellipse((S * 0.77, S * 0.19, S * 0.83, S * 0.25), fill=(255, 255, 255, 190))
    dd.ellipse((S * 0.16, S * 0.72, S * 0.20, S * 0.76), fill=(255, 255, 255, 150))
    img = Image.alpha_composite(img, deco)
    return img.convert("RGB")


master = make_master()
master.save(os.path.join(OUT, "icon-1024.png"))
for name, size in [
    ("apple-touch-icon.png", 180),
    ("icon-192.png", 192),
    ("icon-512.png", 512),
    ("icon-32.png", 32),
]:
    master.resize((size, size), Image.LANCZOS).save(os.path.join(OUT, name))
print("icons done")
