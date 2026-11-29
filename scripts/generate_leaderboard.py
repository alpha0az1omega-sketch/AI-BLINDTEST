import json, os, sys

week_id = sys.argv[1] if len(sys.argv) > 1 else "week-002"
os.makedirs(f"results/{week_id}", exist_ok=True)

with open("medals/ledger.json", "r") as f:
    ledger = json.load(f)

# Filtrer les entrées vérifiées pour la semaine demandée
week_entries = [e for e in ledger if e["week"] == week_id and e["status"] == "VERIFIED"]

md_content = f"# Leaderboard: {week_id}\n\n| Rank | Model | Hash (Preuve) | Status |\n|---|---|---|---|\n"
for i, entry in enumerate(week_entries, 1):
    short_hash = entry["hash"][:16] + "..."
    md_content += f"| {i} | `{entry['model']}` | `{short_hash}` | ✅ {entry['status']} |\n"

with open(f"results/{week_id}/leaderboard.md", "w") as f:
    f.write(md_content)

print(f"[SUCCESS] Leaderboard generated at results/{week_id}/leaderboard.md")
