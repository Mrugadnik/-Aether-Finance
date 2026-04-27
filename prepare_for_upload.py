#!/usr/bin/env python3
"""
Aether Finance - Prepare for PythonAnywhere Upload
This script creates a clean ZIP file with only necessary files
"""

import os
import zipfile
import shutil

# Files to include in upload
essential_files = [
    'server.py',
    'requirements.txt',
    'finance.db',
    'index.html',
    'login.html',
    'README.md'
]

# Directories to include
essential_dirs = [
    'server'
]

# Files to exclude
exclude_patterns = [
    'client',
    'node_modules',
    '__pycache__',
    '.git',
    '.env',
    '*.pyc',
    '*.log'
]

def create_upload_package():
    """Create a clean ZIP for PythonAnywhere upload"""
    
    # Create temp directory
    temp_dir = 'pythonanywhere_upload'
    if os.path.exists(temp_dir):
        shutil.rmtree(temp_dir)
    os.makedirs(temp_dir)
    
    # Copy essential files
    for file in essential_files:
        if os.path.exists(file):
            shutil.copy(file, temp_dir)
            print(f"✅ Copied: {file}")
        else:
            print(f"⚠️  Missing: {file}")
    
    # Copy essential directories
    for dir_name in essential_dirs:
        if os.path.exists(dir_name):
            dest = os.path.join(temp_dir, dir_name)
            shutil.copytree(dir_name, dest, ignore=shutil.ignore_patterns(
                '__pycache__', '*.pyc', '*.log'
            ))
            print(f"✅ Copied directory: {dir_name}")
    
    # Create ZIP
    zip_name = 'aether-finance-pythonanywhere.zip'
    with zipfile.ZipFile(zip_name, 'w', zipfile.ZIP_DEFLATED) as zipf:
        for root, dirs, files in os.walk(temp_dir):
            for file in files:
                file_path = os.path.join(root, file)
                arcname = os.path.relpath(file_path, temp_dir)
                zipf.write(file_path, arcname)
    
    print(f"\n🎉 Created: {zip_name}")
    print(f"📦 Size: {os.path.getsize(zip_name) / 1024:.1f} KB")
    print("\n✨ Ready for PythonAnywhere upload!")
    
    # Clean up temp directory
    shutil.rmtree(temp_dir)
    
    return zip_name

if __name__ == '__main__':
    zip_file = create_upload_package()
    print(f"\n📤 Upload '{zip_file}' to PythonAnywhere Files tab")
