use serde::{Deserialize, Serialize};
use sha2::{Sha256, Digest};

#[derive(Debug, Serialize, Deserialize, Clone)]
pub struct OnChainState {
    pub token_id: u64,
    pub owner: String,
    pub visual_params: serde_json::Value,
    pub provenance_hash: String,
}

pub trait VisionFusionRenderer {
    // Invariant 2 : Le rendu est une fonction pure de l'état.
    // Simule : render(state) -> Framebuffer/Geometry -> Hash
    fn render_to_hash(&self, state: &OnChainState) -> String;
}

pub struct Deterministic3DRenderer;

impl VisionFusionRenderer for Deterministic3DRenderer {
    fn render_to_hash(&self, state: &OnChainState) -> String {
        // ÉTAPE 1 : Génération procédurale déterministe du "Vertex Buffer" 
        // (Dans un vrai moteur WASM, ceci générerait les vertices/bevy mesh)
        let geometry_seed = format!("{}_{}_{}", state.token_id, state.owner, state.visual_params);
        
        // ÉTAPE 2 : Hachage du tampon géométrique pour produire la "preuve de rendu"
        let mut hasher = Sha256::new();
        hasher.update(geometry_seed.as_bytes());
        hasher.update(state.provenance_hash.as_bytes());
        
        format!("FRAMEBUFFER_HASH_{:x}", hasher.finalize())
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_3d_render_invariant() {
        let state = OnChainState {
            token_id: 42,
            owner: "0xZacharieSYLLA".to_string(),
            visual_params: serde_json::json!({"color": "#00FF00", "geometry": "fractal"}),
            provenance_hash: "ipfs://QmVisionFusionGenesis".to_string(),
        };
        
        let renderer = Deterministic3DRenderer;
        let hash_1 = renderer.render_to_hash(&state);
        let hash_2 = renderer.render_to_hash(&state);
        
        // Preuve : Même état on-chain = Même empreinte de rendu 3D, à 100%
        assert_eq!(hash_1, hash_2);
        assert!(hash_1.starts_with("FRAMEBUFFER_HASH_"));
    }
}
