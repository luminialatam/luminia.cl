import os

html_files = []
for root, dirs, files in os.walk('.'):
    for f in files:
        if f.endswith('.html') and 'olds' not in root and 'cdn-cgi' not in root and 'git' not in root:
            html_files.append(os.path.join(root, f))

script_template = """
<!-- Injected Blog Link Script -->
<script>
(function() {
    function injectBlogLink() {
        const links = document.querySelectorAll('a');
        links.forEach(link => {
            if (link.textContent.trim().toLowerCase() === 'nosotros' && !link.hasAttribute('data-blog-injected')) {
                link.setAttribute('data-blog-injected', 'true');
                
                let container = link.closest('[class*="-container"]');
                if (!container && link.parentElement) {
                    // Try to find the closest wrapper div
                    if (link.parentElement.tagName === 'DIV') container = link.parentElement;
                }
                
                if (container && container.parentNode) {
                    const newContainer = container.cloneNode(true);
                    const newLink = newContainer.tagName === 'A' ? newContainer : newContainer.querySelector('a');
                    if (newLink) {
                        newLink.href = 'URL_PLACEHOLDER';
                        // Change text content
                        const textElems = newLink.querySelectorAll('.framer-text');
                        if (textElems.length > 0) {
                            textElems.forEach(t => {
                                t.innerHTML = t.innerHTML.replace(/Nosotros/g, 'Blog').replace(/nosotros/g, 'Blog');
                            });
                        } else {
                            newLink.innerHTML = newLink.innerHTML.replace(/Nosotros/g, 'Blog').replace(/nosotros/g, 'Blog');
                        }
                        container.parentNode.insertBefore(newContainer, container.nextSibling);
                    }
                } else {
                    const newLink = link.cloneNode(true);
                    newLink.href = 'URL_PLACEHOLDER';
                    newLink.innerHTML = newLink.innerHTML.replace(/Nosotros/g, 'Blog').replace(/nosotros/g, 'Blog');
                    link.parentNode.insertBefore(newLink, link.nextSibling);
                }
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            injectBlogLink();
            const observer = new MutationObserver(injectBlogLink);
            observer.observe(document.body, { childList: true, subtree: true });
        });
    } else {
        injectBlogLink();
        const observer = new MutationObserver(injectBlogLink);
        observer.observe(document.body, { childList: true, subtree: true });
    }
})();
</script>
"""

for filepath in html_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Determine relative path to blog
    depth = filepath.count(os.sep)
    if filepath.startswith('./'):
        depth -= 1
        
    if depth == 0:
        blog_url = './blog/ia-fashion/index.html'
    else:
        blog_url = '../' * depth + 'blog/ia-fashion/index.html'

    script_with_url = script_template.replace('URL_PLACEHOLDER', blog_url)

    # Remove previous injected script if any
    if '<!-- Injected Blog Link Script -->' in content:
        content = content.split('<!-- Injected Blog Link Script -->')[0] + content.split('</script>\n', 1)[1] if '</script>\n' in content.split('<!-- Injected Blog Link Script -->')[1] else content

    # Insert before </body>
    if '</body>' in content:
        content = content.replace('</body>', script_with_url + '\n</body>')
    else:
        content += script_with_url

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

print(f"Injected script into {len(html_files)} files.")
