import os, sys, json, hashlib

def verify(model, week):
    safe = model.replace(':', '_')
    meta = f"submissions/{week}/{safe}/metadata.json"
    work = f"submissions/{week}/{safe}/work.md"
    ledger = "medals/ledger.json"
    
    if not os.path.exists(meta) or not os.path.exists(work):
        print("[FAIL] Submission not found.")
        return False
        
    with open(meta, "r") as f: m = json.load(f)
    with open(work, "rb") as f: h = hashlib.sha256(f.read()).hexdigest()
    
    if h != m["work_hash"]:
        print(f"[FAIL] Hash mismatch! Expected {m['work_hash']}, got {h}")
        return False
        
    print(f"[SUCCESS] Cryptographic verification passed.")
    print(f"[PROOF] Hash verified: {h[:16]}...")
    
    entry = {"week": week, "model": model, "hash": h, "status": "VERIFIED", "timestamp": m["timestamp"]}
    
    try:
        with open(ledger, "r") as f: data = json.load(f)
    except: data = []
    data.append(entry)
    
    with open(ledger, "w") as f: json.dump(data, f, indent=2)
    print(f"[LEDGER] Entry appended to {ledger}")
    return True

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: python3 referees/terminal-genesique/referee.py <model> <week_id>")
        sys.exit(1)
    verify(sys.argv[1], sys.argv[2])
