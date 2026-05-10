import re
import os

html_files = [
    'nosotros/index.html',
    'servicios/index.html',
    'blog/ia-fashion/index.html'
]

# We will look for the container blocks like earlier, or just <a> blocks.
# Let's find ANY <a> tag that links to "nosotros" and has "Nosotros" or "nosotros" inside it.
for filepath in html_files:
    if not os.path.exists(filepath): continue
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Pattern 1: <div class=".*?-container">...<a...href=".*nosotros.*>...Nosotros...</p>...</a>...</div>
    pattern1 = re.compile(r'(<div class="framer-[a-z0-9]+-container">\s*<!--\$-->\s*<a[^>]*href="[^"]*nosotros[^"]*"[^>]*>[\s\S]*?Nosotros[\s\S]*?</a>\s*<!--/\$-->\s*</div>)', flags=re.IGNORECASE)
    
    matches = pattern1.finditer(content)
    new_content = content
    count = 0
    for match in matches:
        orig = match.group(1)
        dup = orig.replace('Nosotros', 'Blog').replace('../nosotros', '../blog/ia-fashion').replace('./nosotros', '../blog/ia-fashion')
        dup = re.sub(r'\s*data-framer-page-link-current="true"', '', dup)
        new_content = new_content.replace(orig, orig + "\n" + dup)
        count += 1
        
    # Pattern 2: Mobile nav or inline links: <a...href="...nosotros...">nosotros</a>
    # Wait, they might be in a list or div. Just duplicating the <a> tag might work if it's display: flex with gap.
    pattern2 = re.compile(r'(<a[^>]*href="[^"]*nosotros[^"]*"[^>]*>[\s\S]*?nosotros[\s\S]*?</a>)', flags=re.IGNORECASE)
    
    matches2 = pattern2.finditer(new_content)
    count2 = 0
    for match in matches2:
        orig = match.group(1)
        # Avoid double duplicating if pattern1 already caught it (but pattern1 matches the whole div, pattern2 matches just the a tag. We should skip pattern2 if it's already inside pattern1)
        if '<!--$-->' in orig or 'framer-text' in orig:
             # Just duplicate it safely
             pass
        # Actually, let's just use re.sub on content carefully
    
    # Simpler: just use BeautifulSoup
    pass
