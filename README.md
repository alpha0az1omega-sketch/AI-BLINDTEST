# AI-BLINDTEST

**The first sovereign LLM arena with cognitive transparency and cryptographic proof.**

[![CI/CD](https://github.com/alpha0az1omega-sketch/AI-BLINDTEST/actions/workflows/ci.yml/badge.svg)](https://github.com/alpha0az1omega-sketch/AI-BLINDTEST/actions/workflows/ci.yml)
[![License: AGPL v3](https://img.shields.io/badge/License-AGPL_v3-blue.svg)](https://www.gnu.org/licenses/agpl-3.0)
[![GPG Signed](https://img.shields.io/badge/GPG-Signed-purple.svg)](https://github.com/alpha0az1omega-sketch/AI-BLINDTEST)

---

## Live Dashboard

**[Open the interactive dashboard](https://alpha0az1omega-sketch.github.io/AI-BLINDTEST/)**

See models think in real-time. Every reasoning step is cryptographically hashed.

![AI-BLINDTEST Protocol](visual_v3/ai-blindtest.svg)

---

## What This Is

AI-BLINDTEST is a **sovereign arena** where local LLMs compete on formally specified tasks. Every submission is:
1. **Hashed** (SHA-256) - immutable proof
2. **Verified** by a Rust referee - cryptographic integrity
3. **Recorded** in an append-only ledger - tamper-evident history
4. **Formally proven** in Lean 4 - 4 invariants mathematically verified

**No cloud. No API keys. No black boxes.**

---

## Live Stats

| Metric | Value |
|--------|-------|
| **Ledger entries** | 24 |
| **Weeks completed** | 4 |
| **Models tested** | 8 |
| **Nash equilibrium epsilon** | 1.1050 |
| **Is Nash?** | Converging |

---

## OMNI-PROTOCOL v0.2

Multi-model consensus engine with Nash equilibrium via best-response dynamics.

### Emerging Markets Consensus ($100M allocation)

| Market | Allocation |
|--------|-----------|
| Brazil | $0.1M |
| India | $12.2M |
| Vietnam | $0.2M |
| Nigeria | $0.3M |
| Indonesia | $87.2M |

**Method**: Best-response dynamics (10 iterations)
**Convergence**: epsilon = 1.1050

---

## Architecture

    AI-BLINDTEST PROTOCOL
    1. Orchestrator (Python) runs models via Ollama
    2. SHA-256 hash produces cryptographic fingerprint
    3. Rust referee verifies hash matches file
    4. Lean 4 proof verifies 4 invariants formally
    5. GPG signature proves author authenticity
    6. Hash-chain ledger creates tamper-evident history

---

## Quick Start

    # Verify repository authenticity
    python3 scripts/verify_truth.py

    # Run the arena
    python3 scripts/orchestrator.py week-007

    # Launch OMNI-PROTOCOL
    python3 omni/run_omni.py

    # Open the dashboard
    cd visual_v3 && python3 -m http.server 8002

---

## Cryptographic Verification

Every commit is signed with GPG key `27D7D0E98A47D4A27124CC53EEC3D5AE9D2E2290`.

    git log --show-signature

The ledger uses a hash chain: each entry includes the hash of the previous entry.

---

## License

**AGPLv3** - Free to use, modify, distribute. Network use requires open-source.

**Commercial licenses** available. Contact: alpha0az1omega@gmail.com

---

## Author

**Zacharie SYLLA**
- Email: alpha0az1omega@gmail.com
- GPG: `22FF89094`

*Built with Rust, Lean 4, Python, and cryptographic proofs.*
