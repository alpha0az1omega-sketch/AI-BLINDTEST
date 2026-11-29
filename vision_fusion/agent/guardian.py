import json
import hashlib
import time

class OnChainState:
    def __init__(self, token_id, owner, visual_params, provenance_hash):
        self.token_id = token_id
        self.owner = owner
        self.visual_params = visual_params
        self.provenance_hash = provenance_hash

class HermesGuardian:
    def __init__(self):
        self.audit_log = []

    def _calculate_expected_hash(self, state: OnChainState) -> str:
        # Simule la fonction pure Rust : render(state) -> hash
        # Dans la V2, ceci appellerait le binaire WASM via subprocess ou PyO3
        payload = f"{state.token_id}|{state.owner}|{state.provenance_hash}|{state.visual_params}"
        return f"RENDER_HASH_{hashlib.sha256(payload.encode()).hexdigest()}"

    def verify_and_heal(self, state: OnChainState, reported_render_hash: str) -> dict:
        expected_hash = self._calculate_expected_hash(state)
        is_valid = (expected_hash == reported_render_hash)
        
        audit_entry = {
            "timestamp": time.time(),
            "token_id": state.token_id,
            "expected": expected_hash,
            "reported": reported_render_hash,
            "status": "VALID" if is_valid else "DIVERGENCE_DETECTED"
        }
        self.audit_log.append(audit_entry)
        
        if not is_valid:
            return {
                "action": "HEAL",
                "message": "Frontend divergence detected! Forcing correct render state.",
                "corrected_hash": expected_hash,
                "audit": audit_entry
            }
        
        return {
            "action": "OK",
            "message": "Render state verified and matches on-chain truth.",
            "audit": audit_entry
        }

# ---------- Simulation du flux VISION-FUSION ----------
if __name__ == "__main__":
    # 1. État on-chain légitime
    state = OnChainState(
        token_id=42,
        owner="0xZacharie...",
        visual_params={"color": "#00FF00", "rotation": 1.5},
        provenance_hash="ipfs://QmVisionFusion..."
    )
    
    guardian = HermesGuardian()
    
    print("🛡️  [HERMES GUARDIAN] Démarrage de la surveillance VISION-FUSION...\n")
    
    # 2. Scénario A : Frontend honnête
    print("[TEST A] Frontend honnête...")
    honest_hash = guardian._calculate_expected_hash(state)
    result_a = guardian.verify_and_heal(state, honest_hash)
    print(f"Résultat : {result_a['action']} - {result_a['message']}\n")
    
    # 3. Scénario B : Frontend malveillant (tentative de modifier l'apparence sans changer l'état on-chain)
    print("[TEST B] Frontend malveillant (injection de hash falsifié)...")
    malicious_hash = "RENDER_HASH_FAKE_123456789"
    result_b = guardian.verify_and_heal(state, malicious_hash)
    print(f"Résultat : {result_b['action']}")
    print(f"Message  : {result_b['message']}")
    print(f"Correction forcée vers : {result_b['corrected_hash']}\n")
    
    # 4. Journal d'audit immuable
    print("📜 [AUDIT LEDGER] Historique des vérifications :")
    for entry in guardian.audit_log:
        print(f"  - Token #{entry['token_id']} : {entry['status']}")
