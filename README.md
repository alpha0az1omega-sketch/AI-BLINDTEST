# VISION-FUSION

**The first verifiable visual-computation protocol for tokenized 3D/4D experiences.**

[![CI/CD](https://github.com/alpha0az1omega-sketch/AI-BLINDTEST/actions/workflows/ci.yml/badge.svg)](https://github.com/alpha0az1omega-sketch/AI-BLINDTEST/actions/workflows/ci.yml)
[![License: AGPL v3](https://img.shields.io/badge/License-AGPL_v3-blue.svg)](https://www.gnu.org/licenses/agpl-3.0)
[![AI-Verifiable](https://img.shields.io/badge/AI-Verifiable-green.svg)](./scripts/verify_truth.py)

## Concept

VISION-FUSION turns an interactive 3D experience into a verifiable digital object whose appearance is a direct mathematical consequence of its on-chain state.

## The 4 Invariants

1. Visual state = On-chain state
2. Render = pure function of state
3. Interaction = signed transaction
4. Agent = contract guardian

## Quick Start

1. Verify authenticity: `python3 scripts/verify_truth.py`
2. Test Rust renderer: `cd vision_fusion/renderer && cargo test`
3. Test Foundry contract: `cd vision_fusion/contracts && forge build && forge test`
4. Run guardian: `python3 vision_fusion/agent/guardian.py`
5. Launch arena: `python3 scripts/orchestrator.py week-002`

## Cryptographic Verification

All commits are GPG-signed. Verify with: `git log --show-signature`

Public key: 27D7D0E98A47D4A27124CC53EEC3D5AE9D2E2290

## Commercial License

To use VISION-FUSION in a proprietary product:
- Email: alpha0az1omega@gmail.com
- GPG: 22FF89094

## Contact

Author: Zacharie SYLLA
Email: alpha0az1omega@gmail.com
GPG: 22FF89094
