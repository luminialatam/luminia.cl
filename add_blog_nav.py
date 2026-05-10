import re
import os

html_files = [
    'index.html',
    'nosotros/index.html',
    'proyectos/index.html',
    'servicios/index.html',
    'contacto/index.html'
]

# We want to duplicate the <div class="...-container"><!--$--><a ... href="./nosotros"...>...Nosotros...</p>...</a>...</div>
# to add Blog.
# Actually, the container might have different classes, but let's try to match the <a> tag and its parent div.

for filepath in html_files:
    if not os.path.exists(filepath): continue
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Find the block containing href="./nosotros" or href="../nosotros"
    # Actually, in different pages the href might be "./nosotros" or "../nosotros".
    # We will search for a block like <div class="[^"]+"><!--$--><a [^>]*href="(?:\./|\.\./)nosotros".*?Nosotros.*?</p>.*?</div>\s*</div>\s*</a><!--/\$--></div>
    # It's safer to just replace "Nosotros" with "Blog" and href=".*?nosotros" with href="/blog/ia-fashion/"
    
    # We will look for <div class="[^"]+container[^"]*"><!--$--><a[^>]*href="[^"]*nosotros[^"]*"[^>]*>.*?Nosotros.*?</p>.*?</a><!--/\$--></div>
    # Let's see how many matches we find in index.html
    matches = re.findall(r'<div class="[^"]+-container"><!--\$--><a[^>]*href="[^"]*nosotros[^"]*"[^>]*>.*?Nosotros.*?</p>.*?</a><!--/\$--></div>', content)
    
    for match in set(matches):
        new_item = match.replace('Nosotros', 'Blog').replace('nosotros', 'blog/ia-fashion')
        content = content.replace(match, match + new_item)
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
        
    print(f"Updated {filepath}: {len(matches)} occurrences.")

