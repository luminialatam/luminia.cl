import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Let's find "Nosotros" inside an <a> tag
matches = re.finditer(r'<a[^>]*href="[^"]*"[^>]*>.*?Nosotros.*?</a>', content, flags=re.IGNORECASE)
for i, match in enumerate(matches):
    if i < 5:
        print(f"Match {i}: {match.group(0)}")
