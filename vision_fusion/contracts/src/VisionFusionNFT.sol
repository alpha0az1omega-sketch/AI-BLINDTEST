// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract VisionFusionNFT {
    struct VisualState {
        string visualParams; // Ex: '{"color": "#00FF00", "geometry": "fractal"}'
        string provenanceHash; // Ex: "ipfs://Qm..."
        address owner;
    }

    mapping(uint256 => VisualState) public tokenStates;
    
    // Invariant 1 & 3 : L'interaction (mint) est une transaction signée qui met à jour l'état
    event VisionFusionMinted(uint256 indexed tokenId, address indexed owner, string visualParams, string provenanceHash);

    function mintVisionFusion(
        address to,
        uint256 tokenId,
        string memory visualParams,
        string memory provenanceHash
    ) public {
        require(tokenStates[tokenId].owner == address(0), "Token already minted");
        
        tokenStates[tokenId] = VisualState(visualParams, provenanceHash, to);
        
        // Cet événement est ce que le Gardien Hermes écoute pour déclencher la vérification
        emit VisionFusionMinted(tokenId, to, visualParams, provenanceHash);
    }

    function getVisualState(uint256 tokenId) public view returns (string memory, string memory, address) {
        VisualState memory state = tokenStates[tokenId];
        require(state.owner != address(0), "Token does not exist");
        return (state.visualParams, state.provenanceHash, state.owner);
    }
}
