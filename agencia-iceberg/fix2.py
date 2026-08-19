import os

file_path = 'src/pages/proyectos.astro'
with open(file_path, 'rb') as f:
    content_bytes = f.read()

# Since it was written with corrupted UTF-8 (double encoded), let's just decode as utf-8, then encode as latin1, then decode as utf-8.
# Wait, let's just do a simple replace of the corrupted strings.
content_str = content_bytes.decode('utf-8')

content_str = content_str.replace('KiwilimÃ³n', 'Kiwilimón')
content_str = content_str.replace('aÃ±o', 'año')
content_str = content_str.replace('pequeÃ±a', 'pequeña')
content_str = content_str.replace('adecuaciÃ³n', 'adecuación')
content_str = content_str.replace('frÃ­as', 'frías')
content_str = content_str.replace('dÃ­a', 'día')

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content_str)

print("proyectos.astro encoding fixed.")
