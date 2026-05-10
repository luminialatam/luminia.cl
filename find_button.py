import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Find occurrences of Ver todos los Proyectos
matches = re.finditer(r'<a[^>]*>.*?Ver todos los Proyectos.*?</a>', content, flags=re.IGNORECASE | re.DOTALL)
for i, match in enumerate(matches):
    print(f"Match {i}: {match.group(0)}")

