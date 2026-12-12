#!/usr/bin/env python3
"""Generate launcher PNG icons matching FlyLight's dark #101318 & warm #FFC98A->#5DD39E ring."""

from __future__ import annotations

import math
import struct
import zlib
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "android-app" / "res"


def write_png(path: Path, size: int) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    rows = bytearray()
    cx = cy = (size - 1) / 2.0
    corner_r = size * 0.22
    ring_r = size * 0.265
    ring_w = size * 0.042
    dot_r = size * 0.072

    for y in range(size):
        rows.append(0)  # filter type 0
        for x in range(size):
            # Rounded square mask
            dx_box = max(abs(x - cx) - (size / 2.0 - corner_r), 0.0)
            dy_box = max(abs(y - cy) - (size / 2.0 - corner_r), 0.0)
            dist_box = math.hypot(dx_box, dy_box) - corner_r
            if dist_box > 1.0:
                rows.extend((0, 0, 0, 0))
                continue
            alpha = 255 if dist_box <= 0.0 else max(0, min(255, int((1.0 - dist_box) * 255)))

            # Base #101318 + soft warm ambient glow
            d = math.hypot(x - cx, y - cy)
            glow = max(0.0, 1.0 - d / (size * 0.42)) ** 2 * 0.28
            r = 16.0 + (255.0 - 16.0) * glow
            g = 19.0 + (201.0 - 19.0) * glow
            b = 24.0 + (138.0 - 24.0) * glow

            # Gradient ring (#FFE4B5 -> #FFC98A -> #5DD39E)
            ring_dist = abs(d - ring_r)
            if ring_dist <= ring_w + 1.0:
                t = max(0.0, min(1.0, ((x + y) / (2.0 * size))))
                if t < 0.5:
                    u = t * 2.0
                    rc, gc, bc = 255 + (255 - 255) * u, 228 + (201 - 228) * u, 181 + (138 - 181) * u
                else:
                    u = (t - 0.5) * 2.0
                    rc, gc, bc = 255 + (93 - 255) * u, 201 + (211 - 201) * u, 138 + (158 - 138) * u
                cov = 1.0 if ring_dist <= ring_w else max(0.0, 1.0 - (ring_dist - ring_w))
                r = r * (1 - cov) + rc * cov
                g = g * (1 - cov) + gc * cov
                b = b * (1 - cov) + bc * cov

            # Center dot #EEF1F5
            if d <= dot_r + 1.0:
                cov = 1.0 if d <= dot_r else max(0.0, 1.0 - (d - dot_r))
                r = r * (1 - cov) + 238.0 * cov
                g = g * (1 - cov) + 241.0 * cov
                b = b * (1 - cov) + 245.0 * cov

            rows.extend((int(r), int(g), int(b), alpha))

    def chunk(tag: bytes, data: bytes) -> bytes:
        return struct.pack("!I", len(data)) + tag + data + struct.pack("!I", zlib.crc32(tag + data) & 0xFFFFFFFF)

    ihdr = struct.pack("!IIBBBBB", size, size, 8, 6, 0, 0, 0)
    png = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", ihdr) + chunk(b"IDAT", zlib.compress(bytes(rows), 9)) + chunk(b"IEND", b"")
    path.write_bytes(png)
    print(f"Generated {path} ({size}x{size}, {len(png)} bytes)")


def main() -> None:
    write_png(ROOT / "mipmap-xhdpi" / "ic_launcher.png", 96)
    write_png(ROOT / "mipmap-xxxhdpi" / "ic_launcher.png", 192)


if __name__ == "__main__":
    main()
