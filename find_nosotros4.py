import re

with open('nosotros/index.html', 'r', encoding='utf-8') as f:
    content = f.read()

matches = list(re.finditer(r'<a[^>]*href="[^"]*nosotros(?:/")?"[^>]*>[\s\S]*?Nosotros[\s\S]*?</a>', content, flags=re.IGNORECASE))
print(f"Found {len(matches)} matches")
if matches:
    print(matches[0].group(0)[:300])

