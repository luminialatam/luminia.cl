import os

old_url = "https://res.cloudinary.com/dtae3fkzt/video/upload/v1777921346/luminia-reel-auto-promocion_zzsr20.mp4"
new_url = "https://res.cloudinary.com/dtae3fkzt/video/upload/v1777944127/luminia-reel-proyectos_p7zakq.mp4"

old_poster = "https://res.cloudinary.com/dtae3fkzt/video/upload/v1777921346/luminia-reel-auto-promocion_zzsr20.jpg"
new_poster = "https://res.cloudinary.com/dtae3fkzt/video/upload/v1777944127/luminia-reel-proyectos_p7zakq.jpg"

count = 0
for root, dirs, files in os.walk('.'):
    for f in files:
        if f.endswith('.html') and 'olds' not in root and 'cdn-cgi' not in root and 'git' not in root:
            path = os.path.join(root, f)
            with open(path, 'r', encoding='utf-8') as fh:
                content = fh.read()
            if old_url in content or old_poster in content:
                content = content.replace(old_url, new_url)
                content = content.replace(old_poster, new_poster)
                with open(path, 'w', encoding='utf-8') as fh:
                    fh.write(content)
                count += 1
                print(f"  Updated: {path}")

print(f"\nTotal files updated: {count}")
