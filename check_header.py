import re

with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

headers = re.findall(r'<header[^>]*>.*?</header>', content, flags=re.IGNORECASE | re.DOTALL)
print(f"Total headers: {len(headers)}")

for i, h in enumerate(headers):
    # Print the text content of the header
    text = re.sub(r'<[^>]+>', ' ', h)
    text = re.sub(r'\s+', ' ', text).strip()
    print(f"Header {i}: {text[:100]}")
