import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# find out if the <nav> or <header> is duplicated.
headers = re.findall(r'<header[^>]*>', content)
print("Headers:", len(headers))

navs = re.findall(r'<nav[^>]*>', content)
print("Navs:", len(navs))
