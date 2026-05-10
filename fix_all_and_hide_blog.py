import os

html_files = []
for root, dirs, files in os.walk('.'):
    for f in files:
        if f.endswith('.html') and 'olds' not in root and 'cdn-cgi' not in root and 'git' not in root:
            html_files.append(os.path.join(root, f))

script_template = """
<!-- Injected Luminia Fixes Script v3 -->
<script>
(function() {
    function enforceFixes() {
        // Fix target=_blank for "Ver todos los Proyectos"
        const projLinks = document.querySelectorAll('a');
        projLinks.forEach(a => {
            if (a.textContent.trim().toLowerCase().includes('ver todos los proyectos')) {
                if (a.getAttribute('target') === '_blank') {
                    a.removeAttribute('target');
                }
            }
        });
        
        // Force replace main video due to React hydration overwrite
        const oldVidSrc = 'aeNsGmA1uM1agsv4HcTYC6AXZuc.mp4';
        const newVidSrc = 'https://res.cloudinary.com/dtae3fkzt/video/upload/v1777921346/luminia-reel-auto-promocion_zzsr20.mp4';
        
        const videos = document.querySelectorAll('video');
        videos.forEach(v => {
            // If the video has the old source OR if it's the main header video in proyectos
            if (v.src && v.src.includes(oldVidSrc)) {
                v.src = newVidSrc;
                v.load();
                v.play().catch(e => console.log('Auto-play blocked'));
            }
            
            // Also, if a video was replaced in HTML but React left it empty/broken
            // we can forcefully set it if it matches the Cloudinary URL but isn't loading
            if (v.src === newVidSrc && v.readyState === 0) {
                // Force reload if stuck
                // v.load();
            }
        });
        
        // Hide Blog link if it exists anywhere (the user requested it hidden)
        const allLinks = document.querySelectorAll('a');
        allLinks.forEach(a => {
            if (a.textContent.trim().toLowerCase() === 'blog' || a.textContent.trim().toLowerCase() === 'ver fuente') {
                // If it's a menu item, hide its container
                const container = a.closest('[class*="-container"]');
                if (container) {
                    container.style.display = 'none';
                } else {
                    a.style.display = 'none';
                }
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            enforceFixes();
            const observer = new MutationObserver(enforceFixes);
            observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src', 'target'] });
        });
    } else {
        enforceFixes();
        const observer = new MutationObserver(enforceFixes);
        observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src', 'target'] });
    }
})();
</script>
"""

for filepath in html_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Remove previous script v2 if any
    if '<!-- Injected Blog Link Script v2 -->' in content:
        parts = content.split('<!-- Injected Blog Link Script v2 -->')
        rest = parts[1].split('</script>\n', 1)
        if len(rest) > 1:
            content = parts[0] + rest[1]
        else:
            content = parts[0]

    # Clean any potential previous v3 scripts
    if '<!-- Injected Luminia Fixes Script v3 -->' in content:
        parts = content.split('<!-- Injected Luminia Fixes Script v3 -->')
        rest = parts[1].split('</script>\n', 1)
        if len(rest) > 1:
            content = parts[0] + rest[1]
        else:
            content = parts[0]

    if '</body>' in content:
        content = content.replace('</body>', script_template + '\n</body>')
    else:
        content += script_template

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

print(f"Injected script v3 into {len(html_files)} files.")
