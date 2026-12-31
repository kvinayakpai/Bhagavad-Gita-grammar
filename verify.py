import os
import sys
import json

# Set stdout to UTF-8
sys.stdout.reconfigure(encoding='utf-8')

import re

ROOT = os.path.dirname(os.path.abspath(__file__))

def check_file_exists(p):
    full_path = os.path.join(ROOT, p)
    exists = os.path.exists(full_path)
    print(f"File check: '{p}' -> {'Exists' if exists else 'MISSING'}")
    return exists

def parse_js_var(p, var_name):
    full_path = os.path.join(ROOT, p)
    if not os.path.exists(full_path):
        return None
    with open(full_path, 'r', encoding='utf-8') as f:
        content = f.read()
    # Extract window.VAR = { ... };
    marker = f"window.{var_name} ="
    start_idx = content.find(marker)
    if start_idx == -1:
        print(f"[Error] Could not find '{marker}' in '{p}'")
        return None
    
    js_data = content[start_idx + len(marker):].strip()
    # Strip module.exports
    export_marker = "if (typeof module !== 'undefined'"
    export_idx = js_data.find(export_marker)
    if export_idx != -1:
        js_data = js_data[:export_idx].strip()
    if js_data.endswith(';'):
        js_data = js_data[:-1].strip()
    # Allow JS trailing comma before closing object brace (present in bannanje_kn.js)
    js_data = re.sub(r',\s*\}$', '\n}', js_data)
        
    try:
        data = json.loads(js_data)
        print(f"Parsed commentary file '{p}': {len(data)} entries successfully verified.")
        return data
    except Exception as e:
        print(f"[Error] Failed to parse JSON in '{p}': {e}")
        return None

def verify_redirect():
    print("\nVerifying index.html -> viewer.html redirect...")
    index_path = os.path.join(ROOT, 'index.html')
    if not os.path.exists(index_path):
        print("[Error] index.html missing")
        return False
    with open(index_path, 'r', encoding='utf-8') as f:
        txt = f.read()
    if 'viewer.html' not in txt or 'location.search' not in txt or 'location.hash' not in txt:
        print("[Error] index.html redirect must target viewer.html and preserve location.search & location.hash")
        return False
    print("✅ index.html redirects cleanly to viewer.html with query/hash preservation.")
    return True

def verify_bundle():
    print("\nVerifying viewer.html & Bhagavad_Gita_Grammar_Offline.html bundle integrity...")
    errors = []

    bundle_path = os.path.join(ROOT, 'viewer.html')
    if not os.path.exists(bundle_path):
        errors.append("viewer.html missing")
    else:
        with open(bundle_path, 'r', encoding='utf-8') as f:
            content = f.read()
        if not content.strip().endswith('</html>'):
            errors.append("viewer.html does not end with </html> (truncated)")
        for filename in ('data.js', 'positions.js', 'grammar/manifest.js'):
            if f"/* === inlined from {filename} === */" not in content:
                errors.append(f"viewer.html missing inlined block for '{filename}'")
        if "window.BANNANJE_LAZY = true;" not in content:
            errors.append("viewer.html missing lazy commentary stub (window.BANNANJE_LAZY = true)")
        if content.count("<script") != content.count("</script>"):
            errors.append(f"viewer.html mismatched script tags: {content.count('<script')} <script vs {content.count('</script>')} </script>")

    off_path = os.path.join(ROOT, 'Bhagavad_Gita_Grammar_Offline.html')
    if not os.path.exists(off_path):
        errors.append("Bhagavad_Gita_Grammar_Offline.html missing")
    else:
        with open(off_path, 'r', encoding='utf-8') as f:
            off_content = f.read()
        if not off_content.strip().endswith('</html>'):
            errors.append("Bhagavad_Gita_Grammar_Offline.html does not end with </html> (truncated)")
        for filename in ('bannanje_kn.js', 'bannanje_en.js', 'bannanje_hi.js', 'bannanje_dev.js', 'data.js', 'positions.js'):
            if f"/* === inlined from {filename} === */" not in off_content:
                errors.append(f"Bhagavad_Gita_Grammar_Offline.html missing inlined block for '{filename}'")
        for ch in range(1, 19):
            if f"/* === inlined from grammar/ch{ch:02d}.js === */" not in off_content:
                errors.append(f"Bhagavad_Gita_Grammar_Offline.html missing grammar/ch{ch:02d}.js")
        if off_content.count("<script") != off_content.count("</script>"):
            errors.append("Bhagavad_Gita_Grammar_Offline.html mismatched <script> tags")

    if errors:
        for err in errors:
            print(f"❌ {err}")
        return False

    print(f"✅ viewer.html ({os.path.getsize(bundle_path):,} bytes) & Bhagavad_Gita_Grammar_Offline.html ({os.path.getsize(off_path):,} bytes) verified!")
    return True

def main():
    print("Bhagavad Gita local verification audit\n")
    
    # Check all four files exist and load successfully (702 entries incl. 13.0)
    files_ok = True
    for suffix, var, expected_len in [('kn', 'BANNANJE_VERSE_MEANINGS', 702),
                                      ('en', 'BANNANJE_VERSE_MEANINGS_EN', 702),
                                      ('hi', 'BANNANJE_VERSE_MEANINGS_HI', 702),
                                      ('dev', 'BANNANJE_VERSE_MEANINGS_DEV', 702)]:
        filename = f'bannanje_{suffix}.js'
        if check_file_exists(filename):
            data = parse_js_var(filename, var)
            if data is None or len(data) != expected_len:
                print(f"[Error] Variable '{var}' in '{filename}' has invalid length (got {len(data) if data else 0}, expected {expected_len})")
                files_ok = False
        else:
            files_ok = False
            
    mirror_ok = verify_redirect()
    bundle_ok = verify_bundle()
    
    print("\n" + "="*50)
    if files_ok and mirror_ok and bundle_ok:
        print("✅ SUCCESS: All verification tests passed perfectly! Everything is consistent.")
        sys.exit(0)
    else:
        print("❌ FAILURE: Some consistency checks failed. See errors above.")
        sys.exit(1)

if __name__ == '__main__':
    main()
