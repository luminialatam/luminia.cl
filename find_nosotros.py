import re

html_files = ['nosotros/index.html', 'servicios/index.html']
for filepath in html_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    matches = re.findall(r'<div class="[^"]+-container"><!--\$--><a[^>]*>.*?Nosotros.*?</p>.*?</a><!--/\$--></div>', content)
    print(f"{filepath} matches: {len(matches)}")
    if matches:
        print(matches[0][:200])
