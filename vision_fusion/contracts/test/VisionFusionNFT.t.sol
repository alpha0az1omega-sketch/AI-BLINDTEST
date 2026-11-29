// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;
import "forge-std/Test.sol";
import "../src/VisionFusionNFT.sol";

contract VisionFusionNFTTest is Test {
    VisionFusionNFT nft;
    address user = address(0x456);

    function setUp() public { nft = new VisionFusionNFT(); }

    function testMintAndVerify() public {
        nft.mintVisionFusion(user, 1, '{"color":"#00FF00"}', "ipfs://Qm");
        assertEq(nft.ownerOf(1), user);
        assertTrue(nft.verifyVisualState(1, '{"color":"#00FF00"}', "ipfs://Qm"));
        assertEq(nft.balanceOf(user), 1);
    }

    function testRevertDoubleMint() public {
        nft.mintVisionFusion(user, 1, "a", "b");
        vm.expectRevert("Already minted");
        nft.mintVisionFusion(user, 1, "a", "b");
    }

    function testRevertNonOwnerMint() public {
        vm.prank(user);
        vm.expectRevert("Not owner");
        nft.mintVisionFusion(user, 1, "a", "b");
    }

    function testSupportsInterface() public view {
        assertTrue(nft.supportsInterface(0x01ffc9a7));
        assertTrue(nft.supportsInterface(0x80ac58cd));
    }
}
