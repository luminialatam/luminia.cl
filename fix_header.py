import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

headers = list(re.finditer(r'<header[^>]*>.*?</header>', content, flags=re.IGNORECASE | re.DOTALL))
print(f"Header 0 length: {len(headers[0].group(0))}")
print(f"Header 1 length: {len(headers[1].group(0))}")

# If Header 0 and Header 1 are identical, we should delete Header 1.
# Actually, let's just delete Header 1 from the string.
if len(headers) >= 2:
    if headers[0].group(0) == headers[1].group(0) or "luminia" in headers[1].group(0):
        # wait, let's just delete the second header if it's identical
        content = content[:headers[1].start()] + content[headers[1].end():]
        with open('index.html', 'w', encoding='utf-8') as f:
            f.write(content)
        print("Deleted Header 1 from index.html")
