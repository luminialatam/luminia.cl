import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Look for SVG tags with edit/pencil characteristics, or a framer component named 'edit'
matches = re.finditer(r'<svg[^>]*>.*?</svg>', content, flags=re.IGNORECASE | re.DOTALL)
for match in matches:
    svg = match.group(0)
    if 'edit' in svg.lower() or 'pencil' in svg.lower() or 'lapiz' in svg.lower():
        print("Found SVG with 'edit' or 'pencil':")
        print(svg[:100] + "...")
        print("---")

