import os

html_files = []
for root, dirs, files in os.walk('.'):
    for f in files:
        if f.endswith('.html') and 'olds' not in root and 'cdn-cgi' not in root and 'git' not in root:
            html_files.append(os.path.join(root, f))

for filepath in html_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Replace English text with Spanish
    content = content.replace("We turn sharp strategy into brands and experiences people remember", "Convertimos estrategias brillantes en marcas y experiencias que la gente recuerda.")

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

print("Replaced text.")
