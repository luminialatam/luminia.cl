import os

html_files = []
for root, dirs, files in os.walk('.'):
    for f in files:
        if f.endswith('.html') and 'olds' not in root and 'cdn-cgi' not in root and 'git' not in root:
            html_files.append(os.path.join(root, f))

script_template = """
<!-- Injected Blog Link Script v2 -->
<script>
(function() {
    function injectBlogLink() {
        const links = document.querySelectorAll('a');
        links.forEach(link => {
            if (link.textContent.trim().toLowerCase() === 'nosotros' && !link.hasAttribute('data-blog-injected')) {
                link.setAttribute('data-blog-injected', 'true');
                
                // Find the nearest container that represents the nav item
                let container = link.closest('[class*="-container"]');
                if (!container && link.parentElement) {
                    if (link.parentElement.tagName === 'DIV' || link.parentElement.tagName === 'P') {
                        container = link.parentElement;
                    }
                }
                
                if (container && container.parentNode) {
                    // Check if it's already injected next to it
                    if (container.nextSibling && container.nextSibling.nodeType === 1 && container.nextSibling.textContent.toLowerCase().includes('blog')) {
                        return; // already there
                    }
                    
                    const newContainer = container.cloneNode(true);
                    const newLink = newContainer.tagName === 'A' ? newContainer : newContainer.querySelector('a');
                    if (newLink) {
                        newLink.href = 'URL_PLACEHOLDER';
                        newLink.removeAttribute('data-framer-page-link-current');
                        
                        const textElems = newLink.querySelectorAll('.framer-text');
                        if (textElems.length > 0) {
                            textElems.forEach(t => {
                                t.innerHTML = t.innerHTML.replace(/Nosotros/g, 'Blog').replace(/nosotros/g, 'blog');
                            });
                        } else {
                            newLink.innerHTML = newLink.innerHTML.replace(/Nosotros/g, 'Blog').replace(/nosotros/g, 'blog');
                        }
                        container.parentNode.insertBefore(newContainer, container.nextSibling);
                        
                        // Also try to fix grid layouts if the parent is a grid
                        const parentStyle = window.getComputedStyle(container.parentNode);
                        if (parentStyle.display === 'grid') {
                            // Let the grid auto-flow handle it or increase columns
                        }
                    }
                }
            }
        });
        
        // Fix target=_blank for "Ver todos los Proyectos" if React injects it
        const projLinks = document.querySelectorAll('a');
        projLinks.forEach(a => {
            if (a.textContent.trim().toLowerCase().includes('ver todos los proyectos')) {
                if (a.getAttribute('target') === '_blank') {
                    a.removeAttribute('target');
                }
                // Force href just in case
                if (a.href.endsWith('/proyectos') || a.href.endsWith('/proyectos/')) {
                    // Keep it but no target blank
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

    # Determine relative path
    depth = filepath.count(os.sep)
    if filepath.startswith('./'):
        depth -= 1
        
    if depth == 0:
        blog_url = './blog/ia-fashion/index.html'
    else:
        blog_url = '../' * depth + 'blog/ia-fashion/index.html'

    script_with_url = script_template.replace('URL_PLACEHOLDER', blog_url)

    # Remove previous script if any
    if '<!-- Injected Blog Link Script v2 -->' in content:
        parts = content.split('<!-- Injected Blog Link Script v2 -->')
        rest = parts[1].split('</script>\n', 1)
        if len(rest) > 1:
            content = parts[0] + rest[1]
        else:
            content = parts[0]

    if '</body>' in content:
        content = content.replace('</body>', script_with_url + '\n</body>')
    else:
        content += script_with_url

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

print(f"Injected script v2 into {len(html_files)} files.")
