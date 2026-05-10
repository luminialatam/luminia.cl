import re

with open('./proyectos/index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# The video tag in HTML currently looks like this:
# <video src="https://res.cloudinary.com/dtae3fkzt/video/upload/v1777921346/luminia-reel-auto-promocion_zzsr20.mp4" loop autoplay preload="auto" controls muted playsinline...

new_vid_src = "https://res.cloudinary.com/dtae3fkzt/video/upload/v1777921346/luminia-reel-auto-promocion_zzsr20.mp4"
poster_src = "https://res.cloudinary.com/dtae3fkzt/video/upload/v1777921346/luminia-reel-auto-promocion_zzsr20.jpg"

def add_poster(match):
    vid_tag = match.group(0)
    if 'poster=' not in vid_tag:
        return vid_tag.replace('src=', f'poster="{poster_src}" src=')
    return vid_tag

content = re.sub(r'<video[^>]*src="https://res.cloudinary.com/dtae3fkzt/video/upload/v1777921346/luminia-reel-auto-promocion_zzsr20.mp4"[^>]*>', add_poster, content)

with open('./proyectos/index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Poster added to HTML")
