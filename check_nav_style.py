import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# find <nav> tags
navs = re.findall(r'<nav[^>]*>', content)
for nav in navs:
    print(nav)
