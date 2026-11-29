// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;
import "forge-std/Test.sol";
import "../src/VisionFusionNFT.sol";

contract VisionFusionNFTTest is Test {
    VisionFusionNFT public nft;
    function setUp() public { nft = new VisionFusionNFT(); }
    function testMint() public {
        nft.mintVisionFusion(address(this), 1, '{"color":"#0F0"}', "ipfs://Qm");
        assertTrue(nft.verifyVisualState(1, '{"color":"#0F0"}', "ipfs://Qm"));
    }
}
