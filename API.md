# VISION-FUSION API
## Vérifier l'authenticité
`python3 scripts/verify_truth.py`
## Lancer le Gardien
`python3 vision_fusion/agent/guardian.py`
## Déployer le contrat
`cd vision_fusion/contracts && forge create --rpc-url $RPC_URL --private-key $PRIVATE_KEY src/VisionFusionNFT.sol:VisionFusionNFT`
