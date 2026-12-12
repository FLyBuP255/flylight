#!/usr/bin/env python3
"""Build FlyLight PWA into a compact self-contained app.htm and optionally upload to WLED LittleFS."""

from __future__ import annotations

import argparse
import re
import shutil
import urllib.request
import uuid
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC_DIR = ROOT / "webapp" / "src"
DIST_DIR = ROOT / "webapp" / "dist"


def minify_css(css: str) -> str:
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    css = re.sub(r"\s+", " ", css)
    css = re.sub(r"\s*([{:;,}])\s*", r"\1", css)
    return css.strip()


def minify_js(js: str) -> str:
    # Conservative line-trimming that preserves regexes and string literals safely
    lines = []
    for line in js.splitlines():
        s = line.strip()
        if not s or s.startswith("//"):
            continue
        lines.append(s)
    return "\n".join(lines)


def build_bundle() -> list[Path]:
    DIST_DIR.mkdir(parents=True, exist_ok=True)
    html = (SRC_DIR / "index.html").read_text(encoding="utf-8")
    css = minify_css((SRC_DIR / "style.css").read_text(encoding="utf-8"))
    js = minify_js((SRC_DIR / "app.js").read_text(encoding="utf-8"))

    html = html.replace('<link rel="stylesheet" href="style.css">', f"<style>{css}</style>")
    html = html.replace('<script src="app.js"></script>', f"<script>\n{js}\n</script>")

    app_htm = DIST_DIR / "app.htm"
    app_htm.write_text(html, encoding="utf-8")

    manifest = DIST_DIR / "manifest.json"
    icon = DIST_DIR / "icon.svg"
    shutil.copy2(SRC_DIR / "manifest.json", manifest)
    shutil.copy2(SRC_DIR / "icon.svg", icon)

    out_files = [app_htm, manifest, icon]
    fonts_dir = SRC_DIR / "fonts"
    if fonts_dir.is_dir():
        for font_file in sorted(fonts_dir.glob("*.woff2")):
            dst = DIST_DIR / font_file.name
            shutil.copy2(font_file, dst)
            out_files.append(dst)

    return out_files


def upload_file(ip: str, file_path: Path, remote_name: str) -> None:
    boundary = "----FlyLight" + uuid.uuid4().hex
    data = file_path.read_bytes()
    if remote_name.endswith(".htm"):
        content_type = "text/html"
    elif remote_name.endswith(".json"):
        content_type = "application/json"
    elif remote_name.endswith(".woff2"):
        content_type = "font/woff2"
    else:
        content_type = "image/svg+xml"
    body = (
        f"--{boundary}\r\n"
        f'Content-Disposition: form-data; name="file"; filename="/{remote_name}"\r\n'
        f"Content-Type: {content_type}\r\n\r\n"
    ).encode("utf-8") + data + f"\r\n--{boundary}--\r\n".encode("utf-8")

    req = urllib.request.Request(
        f"http://{ip}/upload",
        data=body,
        method="POST",
        headers={
            "Content-Type": f"multipart/form-data; boundary={boundary}",
            "Content-Length": str(len(body)),
        },
    )
    with urllib.request.urlopen(req, timeout=20) as resp:
        resp_text = resp.read().decode("utf-8", errors="replace")
        print(f"Uploaded /{remote_name} ({len(data)} bytes) -> HTTP {resp.status} {resp_text.strip()}")


def main() -> None:
    parser = argparse.ArgumentParser(description="Build and deploy FlyLight UI to WLED.")
    parser.add_argument("--deploy", action="store_true", help="Upload built files to WLED /edit")
    parser.add_argument("--ip", default="192.168.1.223", help="WLED controller IP")
    args = parser.parse_args()

    files = build_bundle()
    for f in files:
        print(f"Built {f.name}: {f.stat().st_size} bytes")

    if args.deploy:
        for f in files:
            upload_file(args.ip, f, f.name)


if __name__ == "__main__":
    main()
