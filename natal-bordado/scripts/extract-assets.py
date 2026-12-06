#!/usr/bin/env python3
"""Gera as imagens da página a partir dos PDFs do produto.

Uso:  python3 scripts/extract-assets.py <pasta-com-os-pdfs>

A pasta deve conter os arquivos do ZIP "Natal_Bordado_Completo" (00_ a 06_).
Os PDFs NUNCA entram no repositório (ver .gitignore). O script grava apenas
miniaturas em WebP, pequenas demais para impressão, em public/img/natal/, e o
catálogo de nomes dos riscos em src/campaigns/natal/catalog.json.

Requer: pdftoppm e pdftotext (poppler-utils) e Pillow.
"""
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image, ImageChops

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "img" / "natal"
GALLERY = ROOT / "src" / "campaigns" / "natal" / "gallery.json"
CATALOG = ROOT / "src" / "campaigns" / "natal" / "catalog.json"

FILES = {
    "start": "00_Comece_aqui.pdf",
    "v1": "01_Natal_Bordado_112_riscos.pdf",
    "v2": "02_Natal_Bordado_138_novos_riscos.pdf",
    "an": "03_Bonus_Ano_Novo_12_riscos.pdf",
    "guide": "04_Guia_de_cores_pontos_e_inspiracao.pdf",
    "price": "05_Guia_de_precificacao_e_encomendas.pdf",
    "labels": "06_Etiquetas_de_Natal.pdf",
}
BG = (255, 252, 247)


def pages(pdf: Path) -> int:
    out = subprocess.run(["pdfinfo", str(pdf)], capture_output=True, text=True).stdout
    return int(re.search(r"Pages:\s+(\d+)", out).group(1))


def text(pdf: Path, p: int) -> str:
    return subprocess.run(["pdftotext", "-f", str(p), "-l", str(p), str(pdf), "-"],
                          capture_output=True, text=True).stdout


def render(pdf: Path, p: int, dpi: int) -> Image.Image:
    with tempfile.TemporaryDirectory() as d:
        subprocess.run(["pdftoppm", "-r", str(dpi), "-png", "-f", str(p), "-l", str(p),
                        "-singlefile", str(pdf), f"{d}/x"], check=True)
        return Image.open(f"{d}/x.png").convert("RGB")


def trim(im: Image.Image, pad: int = 16) -> Image.Image:
    bg = Image.new("RGB", im.size, im.getpixel((2, 2)))
    diff = ImageChops.difference(im, bg).convert("L").point(lambda v: 255 if v > 40 else 0)
    box = diff.getbbox()
    if not box:
        return im
    l, t, r, b = box
    return im.crop((max(0, l - pad), max(0, t - pad), min(im.width, r + pad), min(im.height, b + pad)))


def square(im: Image.Image, size: int) -> Image.Image:
    im = ImageChops.multiply(im, Image.new("RGB", im.size, BG))  # papel branco -> branco quente
    im.thumbnail((int(size * .86), int(size * .86)), Image.LANCZOS)
    canvas = Image.new("RGB", (size, size), BG)
    canvas.paste(im, ((size - im.width) // 2, (size - im.height) // 2))
    return canvas


def save(im: Image.Image, name: str, width: int | None = None, q: int = 78) -> None:
    if width and im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(OUT / f"{name}.webp", "WEBP", quality=q, method=6)


def catalog(src: Path) -> dict:
    """Mapeia código do risco -> (arquivo, página, nome, categoria)."""
    cat = {}
    for key, prefix in (("v1", ""), ("v2", ""), ("an", "AN")):
        pdf = src / FILES[key]
        for p in range(1, pages(pdf) + 1):
            t = text(pdf, p)
            if "ÍNDICE" in t.upper()[:200] or "SUMÁRIO" in t.upper()[:200]:
                continue
            m = re.search(r"RISCO (\d{3})", t)
            if not m:
                continue
            num = m.group(1)
            code = f"AN{int(num):02d}" if prefix else num
            if code in cat:
                continue
            lines = [ln.strip() for ln in t.splitlines() if ln.strip()]
            i = next(k for k, ln in enumerate(lines) if f"RISCO {num}" in ln)
            after = [ln for ln in lines[i + 1:] if ln != "FIO DE CARINHO"]
            name, group = after[0], after[1]
            cat[code] = {"file": key, "page": p, "name": name, "category": group}
    return cat


def main() -> None:
    src = Path(sys.argv[1] if len(sys.argv) > 1 else ROOT / "product-files").resolve()
    missing = [f for f in FILES.values() if not (src / f).exists()]
    if missing:
        sys.exit(f"Arquivos não encontrados em {src}: {missing}")
    OUT.mkdir(parents=True, exist_ok=True)
    cfg = json.loads(GALLERY.read_text())

    cat = catalog(src)
    CATALOG.write_text(json.dumps({k: {"name": v["name"], "category": v["category"]} for k, v in sorted(cat.items())},
                                  ensure_ascii=False, indent=1) + "\n")
    print(f"catálogo: {len(cat)} riscos")

    # capas e páginas de apresentação
    for name, key, p, w in [("capa-principal", "start", 1, 720), ("capa-volume-1", "v1", 1, 560),
                            ("capa-volume-2", "v2", 1, 560), ("capa-ano-novo", "an", 1, 560),
                            ("capa-guia", "guide", 1, 560), ("capa-precificacao", "price", 1, 560),
                            ("etiquetas", "labels", 1, 720), ("paletas", "guide", 2, 640),
                            ("indice-volume-1", "v1", 5, 640), ("indice-volume-2", "v2", 4, 640)]:
        save(render(src / FILES[key], p, 110), name, w)

    # estudos coloridos de acabamento (guia de inspiração): 4 por página
    slots = [(.0726, .184, .486, .443), (.502, .184, .913, .443),
             (.0726, .534, .486, .793), (.502, .534, .913, .793)]
    for p, codes in cfg["inspiration"].items():
        page = render(src / FILES["guide"], int(p), 160)
        W, H = page.size
        for (x0, y0, x1, y1), code in zip(slots, codes):
            m = .012  # recua um pouco para tirar os cantos arredondados do cartão
            crop = page.crop((int((x0 + m) * W), int((y0 + m) * H), int((x1 - m) * W), int((y1 - m) * H)))
            save(crop, f"acabamento-{code}", 520, 80)

    # miniaturas dos riscos (área do desenho, sem cabeçalho e rodapé)
    wanted = {c for g in cfg["categories"] for c in g["codes"]}
    wanted |= {c for cs in cfg["inspiration"].values() for c in cs}
    wanted |= set(cfg["anoNovo"])
    for code in sorted(wanted):
        info = cat[code]
        page = render(src / FILES[info["file"]], info["page"], 90)
        W, H = page.size
        area = page.crop((int(.06 * W), int(.15 * H), int(.94 * W), int(.80 * H)))
        save(square(trim(area), 360), f"risco-{code}", q=74)
    print(f"miniaturas: {len(wanted)}")

    # imagem de compartilhamento (Open Graph) 1200x630
    og = Image.new("RGB", (1200, 630), (38, 72, 59))
    cover = render(src / FILES["start"], 1, 110)
    cover.thumbnail((400, 566))
    og.paste(cover, (90, 32))
    for i, code in enumerate(["113", "154", "205", "182"]):
        im = Image.open(OUT / f"acabamento-{code}.webp").convert("RGB")
        im.thumbnail((300, 270))
        og.paste(im, (560 + (i % 2) * 310, 40 + (i // 2) * 285))
    og.save(ROOT / "public" / "og-natal.jpg", "JPEG", quality=84, optimize=True)
    print("ok")


if __name__ == "__main__":
    main()
