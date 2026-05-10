import re

with open('servicios/index.html', 'r', encoding='utf-8') as f:
    content = f.read()
matches = re.finditer(r'Nosotros', content)
for m in matches:
    start = max(0, m.start() - 150)
    end = min(len(content), m.end() + 150)
    print(content[start:end])
    print("---")
    break # just show the first one
