import os

html_files = []
for root, dirs, files in os.walk('.'):
    for f in files:
        if f.endswith('.html') and 'olds' not in root and 'cdn-cgi' not in root and 'git' not in root:
            html_files.append(os.path.join(root, f))

for filepath in html_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Replace the empty grid block with a functional one
    old_block = """                        // Also try to fix grid layouts if the parent is a grid
                        const parentStyle = window.getComputedStyle(container.parentNode);
                        if (parentStyle.display === 'grid') {
                            // Let the grid auto-flow handle it or increase columns
                        }"""
    
    new_block = """                        // Fix grid layouts
                        const parentNode = container.parentNode;
                        const parentStyle = window.getComputedStyle(parentNode);
                        if (parentStyle.display === 'grid') {
                            // Try to read existing columns
                            let cols = parentStyle.gridTemplateColumns;
                            // If it has 5 columns (like 5 nav items), add one more
                            if (cols && cols.split(' ').length >= 2) {
                                parentNode.style.gridTemplateColumns = cols + ' min-content';
                            } else {
                                parentNode.style.display = 'flex';
                                parentNode.style.gap = '20px';
                            }
                        } else if (parentStyle.display === 'flex') {
                            // flex is fine
                        }"""

    content = content.replace(old_block, new_block)
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

