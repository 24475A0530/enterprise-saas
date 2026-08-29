import os
import zipfile

src_dir = r"c:\Users\gopiv\Desktop\enterprise saas"
zip_path = r"c:\Users\gopiv\Desktop\enterprise-saas.zip"

if os.path.exists(zip_path):
    os.remove(zip_path)

print(f"Creating zip archive at: {zip_path} from: {src_dir}")

file_count = 0
git_file_count = 0

with zipfile.ZipFile(zip_path, 'w', zipfile.ZIP_DEFLATED) as zipf:
    for root, dirs, files in os.walk(src_dir):
        # Exclude node_modules, dist, .next, coverage to keep zip clean and fast
        if 'node_modules' in dirs:
            dirs.remove('node_modules')
        if '.next' in dirs:
            dirs.remove('.next')
        if 'dist' in dirs:
            dirs.remove('dist')
        if 'coverage' in dirs:
            dirs.remove('coverage')

        for file in files:
            abs_path = os.path.join(root, file)
            rel_path = os.path.relpath(abs_path, src_dir)
            zipf.write(abs_path, rel_path)
            file_count += 1
            if '.git' in rel_path:
                git_file_count += 1

print(f"Zip created successfully! Total files archived: {file_count} (including {git_file_count} .git files).")
