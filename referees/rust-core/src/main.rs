use serde::{Deserialize, Serialize};
use sha2::{Sha256, Digest};
use std::fs;
use std::io::Read;

#[derive(Debug, Deserialize)]
struct Metadata {
    model: String, week: String, timestamp: String, work_hash: String, status: String,
}

#[derive(Debug, Serialize, Deserialize)]
struct LedgerEntry {
    week: String, model: String, hash: String, status: String, timestamp: String,
}

fn main() {
    let args: Vec<String> = std::env::args().collect();
    if args.len() < 3 { println!("Usage: cargo run -- <model> <week_id>"); return; }
    let model = &args[1]; let week = &args[2];
    let safe_model = model.replace(':', "_");
    
    let meta_path = format!("../../submissions/{}/{}/metadata.json", week, safe_model);
    let work_path = format!("../../submissions/{}/{}/work.md", week, safe_model);
    let ledger_path = "../../medals/ledger.json";

    let meta_content = fs::read_to_string(&meta_path).expect("Metadata not found");
    let meta: Metadata = serde_json::from_str(&meta_content).expect("Invalid JSON");
    
    let mut file = fs::File::open(&work_path).expect("Work file not found");
    let mut buffer = Vec::new();
    file.read_to_end(&mut buffer).expect("Failed to read file");
    
    let mut hasher = Sha256::new();
    hasher.update(&buffer);
    let actual_hash = format!("{:x}", hasher.finalize());

    if actual_hash != meta.work_hash { println!("[FAIL] Hash mismatch!"); return; }
    
    println!("[SUCCESS] Rust Referee: Cryptographic verification passed.");
    println!("[PROOF] Hash verified: {}", &actual_hash[..16]);

    let entry = LedgerEntry { week: week.clone(), model: model.clone(), hash: actual_hash, status: "VERIFIED".to_string(), timestamp: meta.timestamp };
    let mut ledger: Vec<LedgerEntry> = if let Ok(content) = fs::read_to_string(ledger_path) {
        serde_json::from_str(&content).unwrap_or_default()
    } else { Vec::new() };
    
    ledger.push(entry);
    fs::write(ledger_path, serde_json::to_string_pretty(&ledger).unwrap()).expect("Ledger write failed");
    println!("[LEDGER] Entry appended via Rust.");
}
