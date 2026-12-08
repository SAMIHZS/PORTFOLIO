"""
verify_links.py
Comprehensive static link and asset verification script for Shaik Sami Hassan Portfolio.
Scans index.html, 404.html, and all projects/*.html files.
Validates all local hrefs, srcs, modal triggers, and favicons.
"""

import os
import re
import sys
from urllib.parse import unquote

sys.stdout.reconfigure(encoding='utf-8')

repo_root = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))

html_files = ["index.html", "404.html"]
projects_dir = os.path.join(repo_root, "projects")
if os.path.exists(projects_dir):
    for f in os.listdir(projects_dir):
        if f.endswith(".html"):
            html_files.append(os.path.join("projects", f))

print(f"Checking {len(html_files)} HTML files for broken references...")

total_references = 0
broken_references = []

for rel_html in html_files:
    full_html = os.path.join(repo_root, rel_html)
    with open(full_html, "r", encoding="utf-8") as fp:
        content = fp.read()
    
    html_dir = os.path.dirname(full_html)
    
    # Extract links from src, href, data-cert-full
    links = []
    links += re.findall(r'src=["\']([^"\']+)["\']', content)
    links += re.findall(r'href=["\']([^"\']+)["\']', content)
    links += re.findall(r'data-cert-full=["\']([^"\']+)["\']', content)
    
    for link in links:
        total_references += 1
        link = link.strip()
        
        # Skip external, anchor, mailto, tel, javascript, data URIs
        if (link.startswith("http://") or
            link.startswith("https://") or
            link.startswith("#") or
            link.startswith("mailto:") or
            link.startswith("tel:") or
            link.startswith("javascript:") or
            link.startswith("data:")):
            continue
        
        # Remove query params & hashes
        clean_path = unquote(link.split("?")[0].split("#")[0])
        if not clean_path:
            continue
            
        # Resolve target path relative to the file location
        target_path = os.path.normpath(os.path.join(html_dir, clean_path))
        
        if not os.path.exists(target_path):
            broken_references.append({
                "source": rel_html,
                "link": link,
                "resolved": target_path
            })

print(f"Total links inspected: {total_references}")
if broken_references:
    print(f"\nFAILED: {len(broken_references)} broken references found:")
    for b in broken_references:
        print(f"  [{b['source']}] -> {b['link']} (expected at: {b['resolved']})")
    sys.exit(1)
else:
    print("SUCCESS: 0 broken references! All local assets, styles, scripts, and links resolve correctly.")
