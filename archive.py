#!/usr/bin/env python3
import os
import zipfile
import pathlib
import fnmatch
import re

def get_ignore_patterns():
    """Parse .gitignore file and return patterns to exclude"""
    patterns = ['.git/**', '*.zip']  # Always exclude .git and zip files
    
    if os.path.exists('.gitignore'):
        with open('.gitignore', 'r') as f:
            for line in f:
                line = line.strip()
                if line and not line.startswith('#'):
                    # Convert .gitignore pattern to fnmatch pattern
                    # Handle directory patterns with trailing slash
                    if line.endswith('/'):
                        patterns.append(f"{line}**")
                    else:
                        patterns.append(line)
    
    return patterns

def should_exclude(path, patterns):
    """Check if path should be excluded based on patterns"""
    path_str = str(path).replace('\\', '/')
    
    for pattern in patterns:
        # Convert gitignore pattern to regex
        regex_pattern = fnmatch.translate(pattern)
        if re.match(regex_pattern, path_str):
            return True
            
        # Also check with path_str prefixed by './' for relative paths
        if re.match(regex_pattern, './' + path_str):
            return True
    
    return False

def create_zip_archive(zip_filename='project_archive.zip'):
    """Create zip archive excluding files matching .gitignore patterns"""
    ignore_patterns = get_ignore_patterns()
    print(f"Exclusion patterns: {ignore_patterns}")
    
    root_dir = pathlib.Path('.')
    with zipfile.ZipFile(zip_filename, 'w', zipfile.ZIP_DEFLATED) as zipf:
        for root, dirs, files in os.walk('.'):
            # Convert to Path objects for easier handling
            root_path = pathlib.Path(root)
            
            # Filter directories
            dirs[:] = [d for d in dirs if not should_exclude(root_path / d, ignore_patterns)]
            
            # Add files that don't match exclusion patterns
            for file in files:
                file_path = root_path / file
                if not should_exclude(file_path, ignore_patterns) and file != zip_filename:
                    arcname = str(file_path).replace('.\\', '', 1)  # Remove leading .\ if present
                    print(f"Adding: {arcname}")
                    zipf.write(file_path, arcname)
    
    print(f"Archive created: {zip_filename}")

if __name__ == "__main__":
    create_zip_archive()