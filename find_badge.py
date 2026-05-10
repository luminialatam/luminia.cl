import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

badge_matches = re.finditer(r'<div[^>]*framer-badge[^>]*>.*?</div>', content, flags=re.IGNORECASE | re.DOTALL)
badge_found = False
for match in badge_matches:
    badge_found = True
    print(match.group(0))

if not badge_found:
    print("No framer-badge found.")
