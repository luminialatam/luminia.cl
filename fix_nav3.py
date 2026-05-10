import re

html_files = ['nosotros/index.html', 'servicios/index.html', 'blog/ia-fashion/index.html']
for filepath in html_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # The container in these files is structured something like:
    # <div class="framer-[a-z0-9]+-container">\s*<!--\$-->\s*<a[^>]*>[\s\S]*?Nosotros[\s\S]*?</a>\s*<!--/\$-->\s*</div>
    # Let's find this pattern
    matches = re.finditer(r'(<div class="framer-[a-z0-9]+-container">\s*<!--\$-->\s*<a[^>]*href="[^"]*(?:nosotros|/nosotros|../nosotros|./nosotros)(?:/")?"[^>]*>[\s\S]*?Nosotros[\s\S]*?</a>\s*<!--/\$-->\s*</div>)', content, flags=re.IGNORECASE)
    
    count = 0
    new_content = content
    # Reverse so replacements don't mess up indices if we use them, but we use string replace
    for match in matches:
        orig = match.group(1)
        dup = orig.replace('Nosotros', 'Blog').replace('../nosotros', '../blog/ia-fashion').replace('./nosotros', '../blog/ia-fashion')
        dup = re.sub(r'\s*data-framer-page-link-current="true"', '', dup)
        new_content = new_content.replace(orig, orig + "\n" + dup)
        count += 1
        
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(new_content)
    print(f"Updated {filepath}: {count} occurrences.")
