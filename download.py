import kagglehub
import shutil
import os

print("Downloading dataset...")
path = kagglehub.competition_download('mumbai-nagar-seva-bmc-civic-complaint-resolution-2018-2024')
print("Downloaded to:", path)

# Copy files to the current directory (c:\Users\Sonal\OneDrive\Desktop\civic)
dest_dir = r"c:\Users\Sonal\OneDrive\Desktop\civic\data"
if not os.path.exists(dest_dir):
    os.makedirs(dest_dir)

for item in os.listdir(path):
    s = os.path.join(path, item)
    d = os.path.join(dest_dir, item)
    if os.path.isdir(s):
        shutil.copytree(s, d, dirs_exist_ok=True)
    else:
        shutil.copy2(s, d)
        
print("Dataset copied to:", dest_dir)
