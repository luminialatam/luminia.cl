import re
import os
import shutil

# Read a base file to copy and modify for the blog
with open('nosotros/index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace H1 text with "IA Fashion"
content = re.sub(r'>Nosotros<', '>IA Fashion<', content)
content = re.sub(r'Descubre cómo construimos el futuro de las marcas', 'Hacemos generación IA de vestidos y ropa que el cliente tiene en sus e-commerce, y le aplicamos a un modelo generado por IA. Noticias, tendencias y creatividad digital.', content)

os.makedirs('blog/ia-fashion', exist_ok=True)
with open('blog/ia-fashion/index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Created blog/ia-fashion/index.html")

# Now let's try to add the Blog link to nosotros and servicios
html_files = ['nosotros/index.html', 'servicios/index.html']
for filepath in html_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # The container usually starts with <div class="framer-[a-z0-9]+-container">
    # Let's find exactly the pattern around Nosotros
    # Since we can't easily parse the DOM with regex reliably, we can find the block:
    # <!--$--><div class="framer-[a-z0-9]+-container"><!--$--><a ...>...Nosotros...</p>...</a>...</div>
    # Actually, let's use a small python script with beautifulsoup if it's available, but it's not guaranteed.
    # Let's write a simple state machine to extract the whole container.
    pass

