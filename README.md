# AI-BLINDTEST

**Sovereign LLM arena prototype — cognitive transparency with cryptographic proof.**

[![CI/CD](https://github.com/alpha0az1omega-sketch/AI-BLINDTEST/actions/workflows/ci.yml/badge.svg)](https://github.com/alpha0az1omega-sketch/AI-BLINDTEST/actions/workflows/ci.yml)
[![License: AGPL v3](https://img.shields.io/badge/License-AGPL_v3-blue.svg)](https://www.gnu.org/licenses/agpl-3.0)

---

## What This Is

AI-BLINDTEST is a **research prototype** exploring how to make LLM evaluation transparent and verifiable. Local models (Ollama) compete on structured tasks. Every output is hashed, verified, and recorded.

**This is a proof-of-concept, not a production tool.**

---

## Live Dashboard

![AI-BLINDTEST in 30 seconds](visual_v3/hero.svg)

Open `visual_v3/index.html` in a browser (or serve with `python3 -m http.server 8002` in the `visual_v3/` folder).

The dashboard shows:
- Reasoning stream: actual model outputs replayed character-by-character
- Hash proof: SHA-256 fingerprint of each submission
- Week timeline: scores across 4 weeks of benchmarks
- Ledger hash-chain: tamper-evident history

---

## Current Stats

| Metric | Value |
|--------|-------|
| Ledger entries | 24 |
| Weeks completed | 4 |
| Models tested | 8 |
| Nash approximation epsilon | 1.1050 |

---

## Architecture

1. **Orchestrator** (Python): runs models via Ollama API
2. **SHA-256 hash**: cryptographic fingerprint of each output
3. **Rust referee**: verifies hash matches file on disk
4. **Lean 4 proof**: verifies structural constraints (sum=100, positivity)
5. **GPG signature**: author authenticity on commits
6. **Hash-chain ledger**: append-only, tamper-evident history

---

## What This Does NOT Do

- **Not a financial decision tool**: the Nash equilibrium is approximate (epsilon=1.1), not exact
- **Not cryptographically secure against the author**: I hold the private GPG key and run everything locally
- **Not formally verified economics**: Lean 4 proves sum=100, not that the allocation is economically optimal
- **Not production-ready**: no web UI, no Claude/GPT-4 integration, no payment system

---

## Quick Start

    # Verify repository
    python3 scripts/verify_truth.py

    # Run arena (week-001 to week-007)
    python3 scripts/orchestrator.py week-007

    # Launch OMNI-PROTOCOL
    python3 omni/run_omni.py

    # Open dashboard
    cd visual_v3 && python3 -m http.server 8002

---

## Cryptographic Verification

Every commit is signed with GPG key `27D7D0E98A47D4A27124CC53EEC3D5AE9D2E2290`.

    git log --show-signature

The ledger uses a hash chain: each entry includes the hash of the previous entry.

---

## License

**AGPLv3** — Free to use, modify, distribute. Network use requires open-source.

---

## Author

**Zacharie SYLLA**
- Email: alpha0az1omega@gmail.com
- GPG: `27D7D0E98A47D4A27124CC53EEC3D5AE9D2E2290`

*Research prototype built with Rust, Lean 4, Python, and Ollama.*
