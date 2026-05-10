import re
import glob
import os

html_files = []
for root, dirs, files in os.walk('.'):
    for f in files:
        if f.endswith('.html'):
            html_files.append(os.path.join(root, f))

for filepath in html_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Remove framer badge container
    new_content = re.sub(r'<div id="__framer-badge-container".*?</div>', '', content, flags=re.DOTALL)
    
    # Just in case, the badge container could be larger and contain multiple nested divs.
    # A better regex is to remove from <div id="__framer-badge-container"> up to the end of body or just before </body>
    # Wait, __framer-badge-container is usually at the very end.
    
    # Let's see where __framer-badge-container is located:
    # Actually, the user says "borra este lapiz en img2,es para editar contenidos, pero es un error!...no debe estar en el html y en ninguna pagina".
    
    # I will look for standard edit overlays. Let's look for "framer-edit" or something.
    pass
