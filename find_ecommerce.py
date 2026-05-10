import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

matches = re.finditer(r'Global Ecommerce', content, flags=re.IGNORECASE)
for match in matches:
    start = max(0, match.start() - 100)
    end = min(len(content), match.end() + 200)
    print(content[start:end])
    print("---")
