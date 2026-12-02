# AI-BLINDTEST

Sovereign LLM arena with cryptographic verification and formal proofs.

## What works today
- Local LLM orchestration (Ollama: llama3.2, qwen2.5, gemma3, aricom-base)
- SHA-256 content hashing + Rust referee
- Lean 4 formal verification (4 invariants proven)
- Append-only ledger with hash chain
- GPG-signed commits (key: 27D7D0E98A47D4A27124CC53EEC3D5AE9D2E2290)
- 7 weeks of benchmarks (week-001 to week-007)
- OMNI-PROTOCOL v0.2: ε-Nash equilibrium via best-response dynamics

## Research-grade (not production)
- Lean proofs: structural (sum=100, positivity), not full game-theoretic
- No Claude/GPT-4 integration yet (Ollama only)
- No web UI (TUI only)

## Quick start
python3 scripts/verify_truth.py
python3 omni/run_omni.py
lean omni/nash_proof.lean

## License
AGPLv3. Commercial licenses available.

## Author
Zacharie SYLLA — alpha0az1omega@gmail.com
