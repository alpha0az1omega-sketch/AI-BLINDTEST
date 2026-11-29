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
    fn render(&self, state: &OnChainState) -> String;
}

pub struct DeterministicRenderer;

impl VisionFusionRenderer for DeterministicRenderer {
    fn render(&self, state: &OnChainState) -> String {
        let payload = format!(
            "{}|{}|{}|{}",
            state.token_id, state.owner, state.provenance_hash, state.visual_params
        );
        let mut hasher = Sha256::new();
        hasher.update(payload.as_bytes());
        format!("RENDER_HASH_{:x}", hasher.finalize())
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_pure_function_invariant() {
        let state = OnChainState {
            token_id: 1,
            owner: "0xABC".to_string(),
            visual_params: serde_json::json!({"color": "#FF5733"}),
            provenance_hash: "ipfs://Qm...".to_string(),
        };
        
        let renderer = DeterministicRenderer;
        let render_1 = renderer.render(&state);
        let render_2 = renderer.render(&state);
        
        assert_eq!(render_1, render_2);
    }
}
