import urllib.request
import zipfile
import os

url = "https://nodejs.org/dist/v20.15.1/node-v20.15.1-win-x64.zip"
dest_dir = "d:/capstone/.node"
zip_path = os.path.join(dest_dir, "node.zip")

if not os.path.exists(dest_dir):
    os.makedirs(dest_dir)

print("Downloading Node.js using Python...")
try:
    # Use custom user agent to avoid bot detection/rejection
    opener = urllib.request.build_opener()
    opener.addheaders = [('User-Agent', 'Mozilla/5.0')]
    urllib.request.install_opener(opener)
    
    urllib.request.urlretrieve(url, zip_path)
    print("Download completed. Extracting Node.js...")
    
    with zipfile.ZipFile(zip_path, 'r') as zip_ref:
        zip_ref.extractall(dest_dir)
        
    print("Extraction completed. Cleaning up...")
    os.remove(zip_path)
    print("Setup complete!")
except Exception as e:
    print(f"Error occurred: {e}")
