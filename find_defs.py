import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

defs = re.findall(r'<svg[^>]*>.*?<path d="M 8 0 L 6.59 1.41 L 12.17 7.*?</svg>', content, flags=re.IGNORECASE | re.DOTALL)
print(defs)
