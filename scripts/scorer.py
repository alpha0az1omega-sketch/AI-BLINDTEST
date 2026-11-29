import json, os, sys

def calculate_score(week_id, model, work_hash):
    # 1. Pénalité immédiate pour sortie vide (Hash SHA-256 du vide)
    if work_hash == "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855":
        return 0, "Empty Output"
    
    # 2. Lecture du fichier de travail
    safe_model = model.replace(':', '_')
    work_path = f"submissions/{week_id}/{safe_model}/work.md"
    
    if not os.path.exists(work_path):
        return 0, "File Not Found"
        
    with open(work_path, "r", encoding="utf-8") as f:
        content = f.read()
    
    # 3. Scoring Multi-Axial Simplifié (Déterministe pour reproductibilité)
    score = 0
    reasons = []
    
    # Axe 1: Effort / Longueur (Max 40 pts)
    length_score = min(40, len(content) // 50)
    score += length_score
    
    # Axe 2: Conformité au Brief (Max 60 pts) - Vérification de mots-clés de la semaine 002
    keywords = ["strategy", "json", "constraint", "regulatory", "halt"]
    matches = sum(1 for kw in keywords if kw.lower() in content.lower())
    compliance_score = int((matches / len(keywords)) * 60)
    score += compliance_score
    
    if compliance_score > 30:
        reasons.append("Good keyword alignment")
    if length_score > 20:
        reasons.append("Sufficient output length")
        
    return min(100, score), ", ".join(reasons) if reasons else "Basic output"

def run_scorer(week_id):
    print(f"[INFO] Running Scorer for {week_id}...")
    os.makedirs(f"results/{week_id}", exist_ok=True)
    
    with open("medals/ledger.json", "r") as f:
        ledger = json.load(f)
        
    scores_data = []
    for entry in ledger:
        if entry["week"] == week_id and entry["status"] == "VERIFIED":
            score, note = calculate_score(week_id, entry["model"], entry["hash"])
            scores_data.append({
                "model": entry["model"],
                "hash": entry["hash"],
                "score": score,
                "notes": note
            })
            
    # Trier par score décroissant
    scores_data.sort(key=lambda x: x["score"], reverse=True)
    
    with open(f"results/{week_id}/scores.json", "w") as f:
        json.dump(scores_data, f, indent=2)
        
    print(f"[SUCCESS] Scores saved to results/{week_id}/scores.json")
    for i, s in enumerate(scores_data, 1):
        print(f"  {i}. {s['model']}: {s['score']}/100 ({s['notes']})")

if __name__ == "__main__":
    week = sys.argv[1] if len(sys.argv) > 1 else "week-002"
    run_scorer(week)
