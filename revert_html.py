import re
import os

html_files = []
for root, dirs, files in os.walk('.'):
    for f in files:
        if f.endswith('.html') and 'olds' not in root and 'cdn-cgi' not in root and 'git' not in root:
            html_files.append(os.path.join(root, f))

for filepath in html_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Pattern 1: the one I added in fix_nav4:
    # It looks like <a ... href="...blog/ia-fashion...">...Blog...</a>
    # We will remove it.
    
    # We also added the container version earlier:
    # <div class="framer-[a-z0-9]+-container">\s*<!--\$-->\s*<a[^>]*href="[^"]*blog/ia-fashion[^"]*"[^>]*>[\s\S]*?Blog[\s\S]*?</a>\s*<!--/\$-->\s*</div>
    
    content = re.sub(r'<div class="framer-[a-z0-9]+-container">\s*<!--\$-->\s*<a[^>]*href="[^"]*blog/ia-fashion[^"]*"[^>]*>[\s\S]*?Blog[\s\S]*?</a>\s*<!--/\$-->\s*</div>', '', content, flags=re.IGNORECASE)
    
    # And the standalone <a> tag:
    content = re.sub(r'<a[^>]*href="[^"]*blog/ia-fashion[^"]*"[^>]*>[\s\S]*?Blog[\s\S]*?</a>', '', content, flags=re.IGNORECASE)

    # Clean up empty lines that might have been left
    content = re.sub(r'\n\s*\n', '\n', content)

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
        
print("Reverted HTML nav duplicates.")
