import os
import glob
import re

files = glob.glob('**/*.html', recursive=True)

old_pattern = r'https://rhvobtwwdyoeiwouhmnj\.supabase\.co/storage/v1/object/sign/assets/video-contacto-luminia\.mp4[^"]*'
new_url = 'https://res.cloudinary.com/dtae3fkzt/video/upload/v1777921346/luminia-reel-auto-promocion_zzsr20.mp4'

for file_path in files:
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
        
    new_content, count = re.subn(old_pattern, new_url, content)
    
    if count > 0:
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Replaced {count} instances in {file_path}")

