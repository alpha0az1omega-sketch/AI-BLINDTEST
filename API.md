# VISION-FUSION API
## Verify authenticity
`python3 scripts/verify_truth.py`
## Launch the Guardian
`python3 vision_fusion/agent/guardian.py`
## Deploy the contract
`cd vision_fusion/contracts && forge create --rpc-url $RPC_URL --private-key $PRIVATE_KEY src/VisionFusionNFT.sol:VisionFusionNFT`
