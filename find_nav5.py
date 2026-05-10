import re
with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Let's search for "Blog" to see if it was added
matches = re.finditer(r'Blog', content)
print(f"Found {sum(1 for _ in matches)} occurrences of 'Blog'")
