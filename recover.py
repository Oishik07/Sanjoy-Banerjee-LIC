import json
import os

transcript_path = r"C:\Users\SANJOY\.gemini\antigravity\brain\1085b489-5d92-4f67-8ec0-56bc648e8966\.system_generated\logs\transcript.jsonl"

files = {
    "index.html": "",
    "css\\style.css": "",
    "js\\main.js": ""
}

# We will just scan for the last write_to_file or replace_file_content and try to reconstruct, 
# but simply finding the last time I wrote the full file is easiest.
with open(transcript_path, 'r', encoding='utf-8') as f:
    lines = f.readlines()

for line in lines:
    try:
        data = json.loads(line)
        if "tool_calls" in data:
            for tc in data["tool_calls"]:
                name = tc.get("function", {}).get("name")
                args_str = tc.get("function", {}).get("arguments", "{}")
                try:
                    args = json.loads(args_str)
                    target = args.get("TargetFile", "")
                    if "index.html" in target and name == "default_api:write_to_file":
                        files["index.html"] = args.get("CodeContent", "")
                    elif "style.css" in target and name == "default_api:write_to_file":
                        files["css\\style.css"] = args.get("CodeContent", "")
                    elif "main.js" in target and name == "default_api:write_to_file":
                        files["js\\main.js"] = args.get("CodeContent", "")
                    
                    # Apply replacements to keep it up to date
                    if name == "default_api:replace_file_content":
                        t = ""
                        if "index.html" in target: t = "index.html"
                        elif "style.css" in target: t = "css\\style.css"
                        elif "main.js" in target: t = "js\\main.js"
                        
                        if t and files[t]:
                            orig = args.get("TargetContent", "")
                            repl = args.get("ReplacementContent", "")
                            files[t] = files[t].replace(orig, repl)
                except Exception as e:
                    pass
    except:
        pass

base_dir = r"C:\Users\SANJOY\Desktop\Sanjoy Portfolio"
for k, v in files.items():
    if v:
        out_path = os.path.join(base_dir, k)
        os.makedirs(os.path.dirname(out_path), exist_ok=True)
        with open(out_path, 'w', encoding='utf-8') as out:
            out.write(v)
        print(f"Recovered {k} successfully.")
