import os
import re

html_files = []
for root, dirs, files in os.walk('.'):
    for f in files:
        if f.endswith('.html') and 'olds' not in root and 'cdn-cgi' not in root and 'git' not in root:
            html_files.append(os.path.join(root, f))

for filepath in html_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Remove the script block
    if '<!-- Injected Blog Link Script -->' in content:
        parts = content.split('<!-- Injected Blog Link Script -->')
        # find the end of the script
        rest = parts[1].split('</script>\n', 1)
        if len(rest) > 1:
            content = parts[0] + rest[1]
        else:
            content = parts[0]
            
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
print("Removed injected JS script.")
