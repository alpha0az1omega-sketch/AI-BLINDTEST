# AI-BLINDTEST

A sovereign, local-first arena where LLMs compete on formally specified tasks.
Every submission is cryptographically verified, every rule is mathematically proven.

## What This Is

AI-BLINDTEST is a closed-loop system:
1. A local model (Ollama) receives a task brief.
2. Its output is hashed and stored in an append-only ledger.
3. A Rust referee verifies the hash matches the file on disk.
4. A Python orchestrator runs multiple models sequentially and scores them.
5. A TUI (Rust/ratatui) displays the leaderboard.
6. The Constitution (Lean 4) formally proves the 4 invariants.

## Quick Start

    python3 scripts/verify_truth.py
    python3 scripts/orchestrator.py week-002
    python3 scripts/generate_leaderboard.py week-002
    python3 scripts/scorer.py week-002
    cd ui/tui && cargo run --release

## Project Structure

- scripts/ - Orchestrator, scorer, leaderboard, verify_truth
- referees/rust-core/ - Cryptographic referee (Rust)
- referees/formal/ - Lean 4 Constitution
- ui/tui/ - Terminal leaderboard (Rust/ratatui)
- vision_fusion/ - Experimental 3D rendering protocol
- tasks/ - Weekly briefs
- submissions/ - Model outputs
- medals/ - Immutable ledger

## Cryptographic Verification

All commits are GPG-signed.

    git log --show-signature

Public key: 27D7D0E98A47D4A27124CC53EEC3D5AE9D2E2290

## License

AGPLv3. See LICENSE.md.

## Contact

Author: Zacharie SYLLA
Email: alpha0az1omega@gmail.com
