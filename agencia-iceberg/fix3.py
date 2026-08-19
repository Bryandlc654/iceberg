import os

file_path = 'src/pages/proyectos.astro'
with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

start_idx = content.find("<!-- Project 2 -->")
end_idx = content.find("</section>\n\n\t\t<!-- Call To Action -->")
if end_idx == -1:
	end_idx = content.find("</section>\r\n\r\n\t\t<!-- Call To Action -->")

if start_idx != -1 and end_idx != -1:
    content = content[:start_idx] + "\n\t\t\t</div>\n\t\t" + content[end_idx:]
    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(content)
    print("proyectos.astro updated.")
else:
    print("Could not find start or end index.")
