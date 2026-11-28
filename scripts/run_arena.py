import os, sys, hashlib, json, time, urllib.request, urllib.error
from datetime import datetime

def run_model(model_name, week_id, prompt_text):
    sub_dir = f"submissions/{week_id}/{model_name.replace(':', '_')}"
    os.makedirs(sub_dir, exist_ok=True)
    
    output_file = f"{sub_dir}/work.md"
    start_time = time.time()
    
    url = "http://localhost:11434/api/generate"
    data = {
        "model": model_name, 
        "prompt": prompt_text, 
        "stream": False,
        "options": {"num_predict": 2048}
    }
    
    try:
        req = urllib.request.Request(
            url,
            data=json.dumps(data).encode('utf-8'),
            headers={'Content-Type': 'application/json'}
        )
        # Timeout étendu à 600 secondes (10 min) pour supporter le chargement CPU
        with urllib.request.urlopen(req, timeout=600) as response:
            result = json.loads(response.read().decode('utf-8'))
            output_text = result.get("response", "")
            
        with open(output_file, "w", encoding="utf-8") as f:
            f.write(output_text)
            
    except urllib.error.URLError as e:
        print(f"[ERROR] Cannot reach Ollama API at {url}.")
        return
    except Exception as e:
        print(f"[ERROR] Execution failed: {e}")
        return
        
    exec_time = time.time() - start_time
    
    with open(output_file, "rb") as f:
        work_hash = hashlib.sha256(f.read()).hexdigest()
        
    metadata = {
        "model": model_name, "week": week_id,
        "timestamp": datetime.now().isoformat(),
        "execution_time_seconds": round(exec_time, 2),
        "work_hash": work_hash, "status": "completed"
    }
    
    with open(f"{sub_dir}/metadata.json", "w", encoding="utf-8") as f:
        json.dump(metadata, f, indent=2)
        
    print(f"[SUCCESS] {model_name} completed.")
    print(f"[PROOF] Hash: {work_hash}")
    print(f"[INFO] Output saved to: {output_file}")

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: python3 scripts/run_arena.py <model> <week_id>")
        sys.exit(1)
        
    model, week = sys.argv[1], sys.argv[2]
    brief_path = f"tasks/{week}/brief.md"
    
    if not os.path.exists(brief_path):
        print(f"[ERROR] Brief not found at {brief_path}")
        sys.exit(1)
        
    with open(brief_path, "r", encoding="utf-8") as f:
        prompt = f.read()
        
    print(f"[INFO] Starting {model} on {week} via Local API...")
    print("[INFO] First run loads the model into RAM. This may take 1-3 minutes on CPU. Please wait...")
    run_model(model, week, prompt)
