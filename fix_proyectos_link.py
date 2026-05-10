import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace href="./proyectos" target="_blank" with href="/proyectos/"
# The string could be href="./proyectos" target="_blank" or target="_blank" href="./proyectos"
# Let's target the exact match from earlier: href="./proyectos" target="_blank"

new_content = re.sub(r'href="\./proyectos"\s+target="_blank"', 'href="/proyectos/"', content)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(new_content)

print("Updated index.html proyectos links")
