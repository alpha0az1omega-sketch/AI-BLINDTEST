# Verification Example

Walk through verifying one real submission from the ledger, step by step.

## Example: llama3.2 on week-001

- **Hash**: e3b0c44298fc1c14
- **Status**: failed

### Step 1 - Check the file exists

    ls submissions/week-001/llama3.2/work.md

### Step 2 - Recompute the SHA-256 hash

    shasum -a 256 submissions/week-001/llama3.2/work.md

Expected prefix: e3b0c44298fc1c14

### Step 3 - Find the ledger entry

    python3 scripts/verify_example.py

Expected output: OK: hash verified for llama3.2 on week-001

### Step 4 - Check the hash chain integrity

    python3 -c "
    import json
    ledger = json.load(open('medals/ledger.json'))
    for i in range(1, len(ledger)):
        if ledger[i].get('prev_hash') != ledger[i-1].get('hash'):
            print('BREAK at', i); break
    else:
        print('Hash chain intact')
    "

### Step 5 - Verify the GPG signature

    git log --show-signature -1

Expected: Good signature from "Zacharie SYLLA <alpha0az1omega@gmail.com>"

### Step 6 - Verify Bitcoin anchor (OpenTimestamps)

    ots verify medals/ledger_root.bin.ots

Expected: The attested data has been recorded in the Bitcoin blockchain.

## One-shot verification

    python3 scripts/verify_truth.py && python3 scripts/verify_example.py

Both must return status VERIFIED / OK.
