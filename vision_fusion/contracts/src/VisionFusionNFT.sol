// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;
import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract VisionFusionNFT is ERC721, Ownable {
    mapping(uint256 => bytes32) public visualStateHash;
    event VisionFusionMinted(uint256 indexed tokenId, address indexed owner, bytes32 stateHash);

    constructor() ERC721("VisionFusion", "VFUSION") Ownable(msg.sender) {}

    function mintVisionFusion(address to, uint256 tokenId, string memory visualParams, string memory provenanceHash) public onlyOwner {
        _mint(to, tokenId);
        visualStateHash[tokenId] = keccak256(abi.encodePacked(visualParams, provenanceHash));
        emit VisionFusionMinted(tokenId, to, visualStateHash[tokenId]);
    }

    function verifyVisualState(uint256 tokenId, string memory visualParams, string memory provenanceHash) public view returns (bool) {
        return visualStateHash[tokenId] == keccak256(abi.encodePacked(visualParams, provenanceHash));
    }
}
