with open('nosotros/index.html', 'r', encoding='utf-8') as f:
    content = f.read()

idx = content.find('Nosotros</p>')
if idx != -1:
    start = max(0, idx - 500)
    end = min(len(content), idx + 500)
    print(content[start:end])
