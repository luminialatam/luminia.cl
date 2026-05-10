import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

svgs = re.finditer(r'<svg[^>]*>.*?</svg>', content, flags=re.IGNORECASE | re.DOTALL)
for i, m in enumerate(svgs):
    svg = m.group(0)
    # Check if this SVG might be the pencil (pencil SVGs often have paths with 'd' containing M...L...Z or standard pencil shapes, but let's just print small SVGs with a single path or so, or those inside an 'a' or 'button')
    # Actually, we can just print the surrounding text or class to guess
    if len(svg) < 500: # pencil SVG is usually small
        print(f"SVG {i}: {svg[:200]}")

