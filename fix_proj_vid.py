import re

with open('./proyectos/index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Let's see what videos are there
videos = re.findall(r'<video[^>]*>', content)
print("Videos in proyectos/index.html:")
for v in videos:
    print(v)
