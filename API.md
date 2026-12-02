# AI-BLINDTEST API

## Local Commands (No HTTP Server, No API Keys)

### Verify Repository

    python3 scripts/verify_truth.py

Returns JSON with commit hash, author, GPG signature status.

### Run Arena

    python3 scripts/orchestrator.py week-007

Executes all models in registry for the specified week.

### Launch OMNI-PROTOCOL

    python3 omni/run_omni.py

Runs 4 models with different personas, computes Nash equilibrium.

### Open Dashboard

    cd visual_v3 && python3 -m http.server 8002

Opens interactive dashboard at http://localhost:8002

### Verify Lean 4 Proof

    cd omni && lean nash_proof.lean

## Data Files

- medals/ledger.json: Append-only ledger (hash-chained)
- omni/omni_decision.json: Nash consensus result
- visual_v3/data/project.json: Combined export for dashboard
- visual_v3/data/reasoning.json: 27 reasoning entries

## No Remote API

This project is local-first. No HTTP API, no cloud service, no API keys.
All computation happens on your machine via Ollama.
