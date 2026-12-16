#!/usr/bin/env python3
"""Builds the FutureFactor360 site.

Pages live in src/pages/*.html. Each starts with a few `key: value` lines, then a line
containing only `---`, then the page body. The shared header, footer and other snippets
live in src/partials/. Running `python3 build.py` writes finished pages into site/,
which is the folder to deploy.
"""
import re
from pathlib import Path

ROOT = Path(__file__).parent
SRC, OUT = ROOT / "src", ROOT / "site"

LAYOUT = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{description}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{description}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@300;500&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/styles.css">
</head>
<body class="{body}">
<a class="skip" href="#main">Skip to content</a>
{header}
<main id="main">
{content}
</main>
{footer}
<script src="assets/js/config.js"></script>
<script src="assets/js/site.js"></script>
{scripts}
</body>
</html>
"""


def partial(name):
    return (SRC / "partials" / f"{name}.html").read_text().strip()


def include(text):
    return re.sub(r"\{\{>\s*([\w-]+)\s*\}\}", lambda m: include(partial(m.group(1))), text)


def build():
    for page in sorted((SRC / "pages").glob("*.html")):
        head, _, body = page.read_text().partition("\n---\n")
        meta = dict(line.split(":", 1) for line in head.strip().splitlines())
        meta = {k.strip(): v.strip() for k, v in meta.items()}
        header = include(partial("header")).replace(f'data-nav="{meta.get("nav", "")}"', 'aria-current="page"')
        header = re.sub(r' data-nav="[\w-]*"', "", header)
        scripts = "\n".join(f'<script src="assets/js/{s.strip()}"></script>' for s in meta.get("scripts", "").split(",") if s.strip())
        html = LAYOUT.format(
            title=meta["title"], description=meta["description"], body=meta.get("body", ""),
            header=header, content=include(body.strip()),
            footer="" if meta.get("footer") == "none" else include(partial("footer")), scripts=scripts,
        )
        (OUT / page.name).write_text(html)
        print("built", page.name)


if __name__ == "__main__":
    build()
