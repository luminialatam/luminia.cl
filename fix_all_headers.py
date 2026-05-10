import re
import os

html_files = []
for root, dirs, files in os.walk('.'):
    for f in files:
        if f.endswith('.html') and 'olds' not in root and 'cdn-cgi' not in root and 'git' not in root:
            html_files.append(os.path.join(root, f))

for filepath in html_files:
    if filepath == './index.html': continue # already did
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    headers = list(re.finditer(r'<header[^>]*>.*?</header>', content, flags=re.IGNORECASE | re.DOTALL))
    if len(headers) >= 2:
        if headers[0].group(0) == headers[1].group(0) or len(headers[0].group(0)) > 5000 and len(headers[0].group(0)) == len(headers[1].group(0)):
            content = content[:headers[1].start()] + content[headers[1].end():]
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"Deleted Header 1 from {filepath}")

