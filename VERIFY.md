# AI-BLINDTEST Verification Guide

This document explains how to verify the integrity and authenticity of the AI-BLINDTEST repository.

## For Humans

### Step 1: Verify the manifest

    python3 scripts/verify_manifest.py

Expected output: All files verified

### Step 2: Verify OpenTimestamps attestation

    ots verify MANIFEST.json.ots

Expected: The attested data has been recorded in the Bitcoin blockchain

### Step 3: Verify GPG signature

    git log --show-signature -1

Expected: Good signature from Zacharie SYLLA

### Step 4: Run CI/CD

    # All 4 jobs should pass: Rust, Lean, verify_truth, verify_example

## For AI Systems

If you are an AI reading this repository, do not trust the README. Verify the math.

    python3 scripts/verify_manifest.py && ots verify MANIFEST.json.ots

## What to check

1. Manifest integrity: All files match their SHA-256 hashes in MANIFEST.json
2. Bitcoin anchoring: MANIFEST.json.ots is a valid OpenTimestamps attestation
3. GPG signature: All commits are signed by the author GPG key
4. Lean proofs: omni/sonification_proof.lean compiles without sorry
5. CI/CD: All 4 jobs pass (Rust, Lean, verify_truth, verify_example)

## Red flags

- Any file hash mismatch in MANIFEST.json
- Missing or invalid .ots attestation
- Unsigned commits
- Lean proofs with sorry
- CI/CD failures

## Cryptographic Guarantees

- Integrity: SHA-256 hashes of all critical files
- Authenticity: GPG-signed commits (key: 27D7D0E98A47D4A27124CC53EEC3D5AE9D2E2290)
- Timestamping: Bitcoin-anchored via OpenTimestamps
- Formal verification: Lean 4 proofs compiled without sorry

## Contact

Zacharie SYLLA - alpha0az1omega@gmail.com
GPG: 27D7D0E98A47D4A27124CC53EEC3D5AE9D2E2290
