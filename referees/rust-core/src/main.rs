use serde::{Deserialize, Serialize};
use sha2::{Sha256, Digest};
use std::fs;
use std::path::Path;

#[derive(Serialize, Deserialize, Debug, Clone)]
struct Metadata {
    model: String,
    week: String,
    timestamp: String,
    work_hash: String,
    status: String,
}

fn main() {
    let args: Vec<String> = std::env::args().collect();
    if args.len() < 3 {
        eprintln!("Usage: arena_referee <model> <week>");
        std::process::exit(1);
    }
    let model = &args[1];
    let week = &args[2];

    let safe_model = model.replace(':', "_");
    let meta_path = format!("../../submissions/{}/{}", week, safe_model);
    let meta_file = format!("{}/metadata.json", meta_path);

    // Si le fichier metadata n'existe pas (timeout/échec), on enregistre un échec
    if !Path::new(&meta_file).exists() {
        println!("[WARN] Metadata not found for {} on {}. Recording failure.", model, week);
        let failure_entry = Metadata {
            model: model.clone(),
            week: week.clone(),
            timestamp: chrono_now(),
            work_hash: "NO_OUTPUT".to_string(),
            status: "FAILED".to_string(),
        };
        append_to_ledger(&failure_entry);
        return;
    }

    let meta_content = fs::read_to_string(&meta_file).expect("Failed to read metadata");
    let meta: Metadata = serde_json::from_str(&meta_content).expect("Failed to parse metadata");

    let work_file = format!("{}/work.md", meta_path);
    let work_content = fs::read_to_string(&work_file).expect("Failed to read work.md");
    let mut hasher = Sha256::new();
    hasher.update(work_content.as_bytes());
    let computed_hash = format!("{:x}", hasher.finalize());

    if computed_hash == meta.work_hash {
        println!("[SUCCESS] Rust Referee: Cryptographic verification passed.");
        println!("[PROOF] Hash verified: {}", &computed_hash[..16]);
        append_to_ledger(&meta);
    } else {
        eprintln!("[FAIL] Hash mismatch! Expected {}, got {}", meta.work_hash, computed_hash);
        std::process::exit(1);
    }
}

fn chrono_now() -> String {
    use std::time::{SystemTime, UNIX_EPOCH};
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap()
        .as_secs()
        .to_string()
}

fn append_to_ledger(entry: &Metadata) {
    let ledger_path = "../../medals/ledger.json";
    let mut ledger: Vec<Metadata> = if Path::new(ledger_path).exists() {
        let content = fs::read_to_string(ledger_path).unwrap_or_else(|_| "[]".to_string());
        serde_json::from_str(&content).unwrap_or_default()
    } else {
        Vec::new()
    };
    ledger.push(entry.clone());
    fs::write(ledger_path, serde_json::to_string_pretty(&ledger).unwrap()).unwrap();
    println!("[LEDGER] Entry appended: {} - {}", entry.model, entry.status);
}
