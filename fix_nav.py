import re

html_files = ['nosotros/index.html', 'servicios/index.html']
for filepath in html_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Find the container of Nosotros
    # It starts with <div class="framer-npga8q-container"> or similar.
    # Actually, we can just find 'href="../nosotros"' and backtrack to '<div class="framer-...-container">'
    
    matches = re.finditer(r'<div class="[^"]+-container">\s*<!--\$-->\s*<a[^>]*href="[^"]*(?:\.\./)?nosotros(?:/")?"[^>]*>.*?Nosotros.*?</p>.*?</a>\s*<!--/\$-->\s*</div>', content, flags=re.IGNORECASE | re.DOTALL)
    
    count = 0
    new_content = content
    for match in matches:
        orig = match.group(0)
        # Duplicate it
        dup = orig.replace('Nosotros', 'Blog').replace('../nosotros', '../blog/ia-fashion').replace('./nosotros', '../blog/ia-fashion')
        
        # also we need to remove data-framer-page-link-current="true" from the dup if it exists
        dup = re.sub(r'\s*data-framer-page-link-current="true"', '', dup)
        
        new_content = new_content.replace(orig, orig + "\n" + dup)
        count += 1
        
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(new_content)
    print(f"Updated {filepath}: {count} occurrences.")

