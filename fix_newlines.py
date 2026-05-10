import os

html_files = []
for root, dirs, files in os.walk('.'):
    for f in files:
        if f.endswith('.html') and 'olds' not in root and 'cdn-cgi' not in root and 'git' not in root:
            html_files.append(os.path.join(root, f))

for filepath in html_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Remove the newlines that we might have introduced
    # Since original minified HTML shouldn't have random newlines inside the <nav>
    # Let's just remove newlines inside the nav or header if it was minified, but wait, it's safer to just remove newlines right after </a> if there's no other text.
    # Actually, let's just use regex to remove newlines between </a> and <div
    pass
