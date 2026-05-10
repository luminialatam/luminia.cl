import re

html_files = ['nosotros/index.html', 'servicios/index.html']
for filepath in html_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Find <a href="...nosotros..."> ... </a>
    matches = re.finditer(r'(<a[^>]*href="[^"]*(?:\.\./)?nosotros(?:/")?"[^>]*>.*?Nosotros.*?</p>\s*</div>\s*<div[^>]*></div>\s*</div>\s*<div[^>]*>\s*<div[^>]*></div>\s*</div>\s*</a>)', content, flags=re.IGNORECASE | re.DOTALL)
    
    count = 0
    new_content = content
    for match in matches:
        orig = match.group(1)
        # Duplicate it
        dup = orig.replace('Nosotros', 'Blog').replace('../nosotros', '../blog/ia-fashion').replace('./nosotros', '../blog/ia-fashion')
        
        # remove data-framer-page-link-current="true"
        dup = re.sub(r'\s*data-framer-page-link-current="true"', '', dup)
        
        # Try to replace it along with the container if it's there
        # but if we just append dup, it might break the flex layout if the container is not duplicated.
        # Let's search back to find the <div class=".*?-container">
        pass
        
