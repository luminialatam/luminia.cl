import re
with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Change href="/proyectos/" to href="./proyectos/index.html"
# But it might be href="/proyectos" or something.
# We will look for <a...href="/proyectos/"...Ver todos los Proyectos...</a>
content = re.sub(r'href="/proyectos/?"', 'href="./proyectos/index.html"', content)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Fixed proyectos link.")
