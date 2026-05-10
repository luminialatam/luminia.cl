import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Let's find the exact block for Ver Fuente and its container
matches = list(re.finditer(r'<div[^>]*>.*?Ver Fuente.*?</div[^>]*>', content, flags=re.IGNORECASE))
# this is too broad or too narrow, let's just find the closest <div to Ver Fuente
# the output was: class="framer-text">Ver Fuente</p></div><div data-framer-name="Right Icon" class="framer-r0AVb framer-1r8jn3m" style="--43q7um:var(--token-2d91bfb1-1bb0-467e-bf37-8ef020f4f815, rgb(0, 0, 0));transform:none"></div></div>

# Let's replace the text "Ver Fuente" with "<a href="/blog/ia-fashion/" target="_blank" style="color: inherit; text-decoration: none;">Ver Fuente</a>"
new_content = re.sub(
    r'Ver Fuente', 
    r'<a href="/blog/ia-fashion/" target="_blank" style="color: inherit; text-decoration: none;">Ver Fuente</a>', 
    content
)

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(new_content)

print("Updated Ver Fuente links.")
