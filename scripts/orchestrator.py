import os, sys, json, subprocess, time

def run_orchestrator(week_id):
    print(f"[INFO] Starting Arena Orchestrator for {week_id}...")
    
    registry_path = "models/registry.json"
    if not os.path.exists(registry_path):
        print(f"[ERROR] {registry_path} not found.")
        return
        
    with open(registry_path, "r") as f:
        registry = json.load(f)
    
    models_to_run = registry.get(week_id, [])
    if not models_to_run:
        print(f"[WARN] No models registered for {week_id}.")
        return

    ledger_path = "medals/ledger.json"
    try:
        with open(ledger_path, "r") as f:
            ledger = json.load(f)
    except FileNotFoundError:
        ledger = []

    rust_dir = os.path.abspath("referees/rust-core")

    for model in models_to_run:
        already_done = any(entry["week"] == week_id and entry["model"] == model and entry["status"] == "VERIFIED" for entry in ledger)
        
        if already_done:
            print(f"[SKIP] {model} already verified for {week_id}.")
            continue

        print(f"\n[INFO] Launching: {model} ...")
        subprocess.run(["python3", "scripts/run_arena.py", model, week_id], check=True)
        
        print(f"[INFO] Verifying: {model} ...")
        # Chemin corrigé : on est déjà dans rust_dir, donc on appelle juste "cargo run -- ..."
        subprocess.run(["cargo", "run", "--", model, week_id], cwd=rust_dir, check=True)
        
        time.sleep(2)

    print(f"\n[SUCCESS] Week {week_id} completed. Check medals/ledger.json")

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python3 scripts/orchestrator.py <week_id>")
        sys.exit(1)
    run_orchestrator(sys.argv[1])
