import os
import glob

# The files to process
files = glob.glob('**/*.html', recursive=True)

# The new links in order
new_links = [
    "https://www.instagram.com/luminia.latam/",
    "https://www.linkedin.com/company/luminia-chile/",
    "#",
    "#"
]

old_link_pattern = "https://framer.com/projects/new?duplicate=vLF58K38Se7Obci8fvXF&amp;via=cristianmielu"

for file_path in files:
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # We want to replace the occurrences of the old link with the new links sequentially
    # Let's count occurrences first
    count = content.count(old_link_pattern)
    
    if count == 0:
        continue
        
    print(f"Found {count} occurrences in {file_path}")
    
    # Let's do string replacement manually
    parts = content.split(old_link_pattern)
    
    if count >= 4:
        # Assuming the footer links are always in groups of 4 or 8 or 12 because of responsive variants in Framer
        # Framer usually duplicates components for breakpoints (Desktop, Tablet, Mobile)
        # So we might have 3 variants * 4 links = 12 occurrences
        new_content = parts[0]
        for i in range(count):
            link_index = i % 4
            new_content += new_links[link_index] + parts[i+1]
            
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {file_path}")

