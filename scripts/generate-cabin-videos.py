#!/usr/bin/env python3
"""
Generate widescreen 16:9 cabin-movement videos with Gemini Omni 1.2 Flash
from the studio keyframes in public/showcase/.

Prerequisites (run once locally):
  pip install -U google-genai
  set GEMINI_API_KEY=<your-key>          # Windows PowerShell: $env:GEMINI_API_KEY="..."

Usage:
  python scripts/generate-cabin-videos.py --dry-run
  python scripts/generate-cabin-videos.py --resolution 1080p
  python scripts/generate-cabin-videos.py --only explode
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SHOWCASE_DIR = ROOT / "public" / "showcase"
OUT_DIR = SHOWCASE_DIR / "videos"
MODEL_ID = "gemini-omni-1.2-flash"

JOBS = [
    {
        "id": "explode",
        "first_frame": SHOWCASE_DIR / "cabin-hero-assembled.jpg",
        "last_frame": SHOWCASE_DIR / "cabin-hero-exploded.jpg",
        "duration": "8s",
        "output": OUT_DIR / "cabin-explode-transition.mp4",
        "prompt": (
            "In a single continuous studio shot on the exact warm off-white #f2efe9 backdrop, "
            "the assembled walnut study cabin gently disassembles along precise architectural axes "
            "into the exploded layout of the final frame: overhead cabinet doors swing open as the "
            "cabinet lifts, curved acoustic side wings slide outward symmetrically, book ledge and "
            "desk slab separate smoothly, brushed silver screws float gently outward, and the black "
            "ergonomic mesh chair without headrest glides downward. Keep lighting soft and constant, "
            "left 45% calm empty background, no text, no logos, no dialogue, soft subtle wood foley."
        ),
    },
    {
        "id": "detail",
        "first_frame": SHOWCASE_DIR / "cabin-detail-desk.jpg",
        "last_frame": None,
        "duration": "8s",
        "output": OUT_DIR / "cabin-detail-push.mp4",
        "prompt": (
            "Use this image as the starting frame. In a single unbroken slow architectural dolly move, "
            "glide slightly closer toward the walnut study cabin on the left half while keeping the "
            "entire right 45% calm empty #f2efe9 background steady. The recessed 4000K task light warms "
            "softly across the wood grain, open blank notebook, and ergonomic mesh chair backrest with "
            "generous recline space. No scene cuts, no text, no dialogue, quiet ambient room tone."
        ),
    },
    {
        "id": "evening",
        "first_frame": SHOWCASE_DIR / "cabin-hall-evening.jpg",
        "last_frame": None,
        "duration": "10s",
        "output": OUT_DIR / "cabin-hall-evening.mp4",
        "prompt": (
            "Use this image as the starting frame. In a single continuous ultra-slow gimbal push straight "
            "down the quiet central aisle between the walnut wooden study cabins, warm 4000K desk LEDs "
            "cast steady amber reflections along the matte tiled floor while the ceiling remains deep calm "
            "espresso shadow. Peaceful 24/7 reading room silence. No people, no text, no cuts, no dialogue, "
            "barely audible quiet air-conditioning hum."
        ),
    },
]


def redact(text: str) -> str:
    key = os.environ.get("GEMINI_API_KEY", "")
    out = str(text)
    if key and len(key) >= 8:
        out = out.replace(key, "[REDACTED_KEY]")
    out = re.sub(r"AIza[0-9A-Za-z_\-]{30,}", "[REDACTED_KEY]", out)
    out = re.sub(r"AQ\.[0-9A-Za-z_\-]{20,}", "[REDACTED_KEY]", out)
    return out


def upload_and_wait(client, path: Path, types_mod):
    mime = "image/jpeg" if path.suffix.lower() in {".jpg", ".jpeg"} else "image/png"
    uploaded = client.files.upload(
        file=str(path),
        config=types_mod.UploadFileConfig(display_name=path.name, mime_type=mime),
    )
    for _ in range(40):
        meta = client.files.get(name=uploaded.name)
        state = getattr(meta.state, "name", str(meta.state))
        if state == "ACTIVE":
            uri = meta.uri.split("?")[0]
            return {"type": "image", "uri": uri, "mime_type": meta.mime_type or mime}
        if state == "FAILED":
            raise RuntimeError(f"Upload processing failed for {path.name}")
        time.sleep(2)
    raise TimeoutError(f"Timed out waiting for {path.name} to become ACTIVE")


def run() -> int:
    parser = argparse.ArgumentParser(description="Generate cabin videos via Gemini Omni 1.2 Flash.")
    parser.add_argument("--resolution", default="1080p", choices=["360p", "720p", "1080p", "4k"])
    parser.add_argument("--only", choices=[j["id"] for j in JOBS], default=None)
    parser.add_argument("--dry-run", action="store_true", help="Print planned requests without calling API.")
    args = parser.parse_args()

    selected = [j for j in JOBS if args.only is None or j["id"] == args.only]

    if args.dry_run:
        plan = [
            {
                "id": j["id"],
                "model": MODEL_ID,
                "first_frame": str(j["first_frame"].relative_to(ROOT)),
                "first_frame_exists": j["first_frame"].exists(),
                "last_frame": str(j["last_frame"].relative_to(ROOT)) if j["last_frame"] else None,
                "last_frame_exists": j["last_frame"].exists() if j["last_frame"] else None,
                "aspect_ratio": "16:9",
                "resolution": args.resolution,
                "duration": j["duration"],
                "output": str(j["output"].relative_to(ROOT)),
            }
            for j in selected
        ]
        print(json.dumps(plan, indent=2))
        return 0

    if not os.environ.get("GEMINI_API_KEY"):
        print("Error: GEMINI_API_KEY is not set in the environment.", file=sys.stderr)
        return 1

    try:
        from google import genai
        from google.genai import types
    except ImportError:
        print("Error: google-genai is not installed. Run: pip install -U google-genai", file=sys.stderr)
        return 1

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    client = genai.Client(http_options=types.HttpOptions(timeout=900 * 1000))

    for job in selected:
        if not job["first_frame"].exists():
            print(f"Missing first frame: {job['first_frame']}", file=sys.stderr)
            return 1
        if job["last_frame"] and not job["last_frame"].exists():
            print(f"Missing last frame: {job['last_frame']}", file=sys.stderr)
            return 1

        print(f"[{job['id']}] Uploading keyframes...")
        parts = [upload_and_wait(client, job["first_frame"], types)]
        if job["last_frame"]:
            parts.append(upload_and_wait(client, job["last_frame"], types))
        parts.append({"type": "text", "text": job["prompt"]})

        print(f"[{job['id']}] Calling {MODEL_ID} ({args.resolution}, {job['duration']})...")
        try:
            interaction = client.interactions.create(
                model=MODEL_ID,
                input=parts,
                response_format={
                    "type": "video",
                    "delivery": "uri",
                    "aspect_ratio": "16:9",
                    "resolution": args.resolution,
                    "duration": job["duration"],
                },
            )
            video = interaction.output_video
            if not video or not video.uri:
                raise RuntimeError(f"No video returned for job '{job['id']}'")
            raw = client.files.download(file=video.uri)
            job["output"].write_bytes(raw)
            print(f"[{job['id']}] Saved -> {job['output'].relative_to(ROOT)}")
        except Exception as exc:
            print(f"[{job['id']}] Failed: {redact(exc)}", file=sys.stderr)
            return 1

    print("\nAll videos ready. Wire paths into components/showcase/tokens.ts -> SHOWCASE_MEDIA.videos")
    return 0


if __name__ == "__main__":
    raise SystemExit(run())
