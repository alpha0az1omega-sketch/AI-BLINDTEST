# Contributing to AI-BLINDTEST

This is a research prototype. Contributions welcome in these areas:

## Good first issues
- Add new weekly benchmarks (create a brief in `tasks/week-XXX/`)
- Improve the dashboard UI (visual_v3/)
- Add Rust unit tests to `referees/rust-core/`

## Not accepting right now
- Financial decision features (this is not a trading tool)
- Cloud/API integrations (project is local-first by design)

## Code style
- Python: no external deps beyond stdlib + requests
- Rust: no unsafe blocks
- Lean 4: proofs must compile with `lean nash_proof.lean`

## Signing commits
All commits must be GPG-signed. Unsigned PRs will not be merged.
