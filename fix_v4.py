import os

html_files = []
for root, dirs, files in os.walk('.'):
    for f in files:
        if f.endswith('.html') and 'olds' not in root and 'cdn-cgi' not in root and 'git' not in root:
            html_files.append(os.path.join(root, f))

script_template = """
<!-- Injected Luminia Fixes Script v4 -->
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
        const newVidSrc = 'https://res.cloudinary.com/dtae3fkzt/video/upload/v1777921346/luminia-reel-auto-promocion_zzsr20.mp4';
        const showreel = document.getElementById('showreel');
        if (showreel) {
            const videos = showreel.querySelectorAll('video');
            videos.forEach(v => {
                if (v.src !== newVidSrc) {
                    v.src = newVidSrc;
                }
                if (v.readyState === 0) {
                    v.load();
                }
            });
        }
        
        // Also force replace any video that might have the old framer URL on other pages
        const oldVidSrc = 'aeNsGmA1uM1agsv4HcTYC6AXZuc.mp4';
        const allVideos = document.querySelectorAll('video');
        allVideos.forEach(v => {
            if (v.src && v.src.includes(oldVidSrc) && v.src !== newVidSrc) {
                v.src = newVidSrc;
                v.load();
            }
        });
        
        // Hide Blog link
        const allLinks = document.querySelectorAll('a');
        allLinks.forEach(a => {
            const txt = a.textContent.trim().toLowerCase();
            if (txt === 'blog' || txt === 'ver fuente') {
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

    # Clean any potential previous scripts v3
    if '<!-- Injected Luminia Fixes Script v3 -->' in content:
        parts = content.split('<!-- Injected Luminia Fixes Script v3 -->')
        rest = parts[1].split('</script>\n', 1)
        if len(rest) > 1:
            content = parts[0] + rest[1]
        else:
            content = parts[0]

    # Insert v4
    if '</body>' in content:
        content = content.replace('</body>', script_template + '\n</body>')
    else:
        content += script_template

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

print(f"Injected script v4 into {len(html_files)} files.")
