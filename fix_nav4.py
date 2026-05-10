import re

html_files = [
    'nosotros/index.html',
    'servicios/index.html',
    'blog/ia-fashion/index.html'
]

for filepath in html_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Find the link block for 'nosotros' or 'Nosotros'
    # It could be <a ...>...Nosotros...</a> or it could be inside a container.
    # To be extremely safe and not break HTML, we will find <a ...href="...nosotros..."> and its closing </a>.
    # And duplicate the whole <a ...>...</a> element, replacing "Nosotros" with "Blog" and "nosotros" with "blog/ia-fashion"

    matches = re.finditer(r'(<a[^>]*href="[^"]*nosotros[^"]*"[^>]*>[\s\S]*?(?:Nosotros|nosotros)[\s\S]*?</a>)', content, flags=re.IGNORECASE)
    
    count = 0
    new_content = content
    # Do replacements from right to left so we don't mess up indices if we were using indices.
    # We use string replace. Since there might be duplicate strings, we'll process carefully.
    # Actually, some a tags might be wrapped in a specific div. Let's try to grab a surrounding div if it's there.
    
    # Let's match: (?:<div class="[^"]+-container">\s*<!--\$-->\s*)?<a[^>]*href="[^"]*nosotros[^"]*"[^>]*>[\s\S]*?(?:Nosotros|nosotros)[\s\S]*?</a>(?:\s*<!--/\$-->\s*</div>)?
    pattern = re.compile(r'((?:<div class="[^"]+-container">\s*<!--\$-->\s*)?<a[^>]*href="[^"]*nosotros[^"]*"[^>]*>[\s\S]*?(?:Nosotros|nosotros)[\s\S]*?</a>(?:\s*<!--/\$-->\s*</div>)?)', flags=re.IGNORECASE)
    
    for match in reversed(list(pattern.finditer(content))):
        orig = match.group(1)
        dup = orig.replace('Nosotros', 'Blog').replace('nosotros', 'blog/ia-fashion')
        dup = re.sub(r'\s*data-framer-page-link-current="true"', '', dup)
        
        # Insert the dup after the orig
        start = match.start()
        end = match.end()
        new_content = new_content[:end] + "\n" + dup + new_content[end:]
        count += 1
        
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(new_content)
    print(f"Updated {filepath}: {count} occurrences.")
