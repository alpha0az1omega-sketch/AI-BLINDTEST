// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract VisionFusionNFT {
    string private constant NAME = "VisionFusion";
    string private constant SYMBOL = "VFUSION";

    address public owner;

    mapping(uint256 => address) private _owners;
    mapping(address => uint256) private _balances;
    mapping(uint256 => address) private _tokenApprovals;
    mapping(address => mapping(address => bool)) private _operatorApprovals;
    mapping(uint256 => bytes32) public visualStateHash;

    event Transfer(address indexed from, address indexed to, uint256 indexed tokenId);
    event Approval(address indexed owner, address indexed approved, uint256 indexed tokenId);
    event ApprovalForAll(address indexed owner, address indexed operator, bool approved);
    event VisionFusionMinted(uint256 indexed tokenId, address indexed owner, bytes32 stateHash);

    modifier onlyOwner() { require(msg.sender == owner, "Not owner"); _; }

    constructor() { owner = msg.sender; }

    function supportsInterface(bytes4 id) public pure returns (bool) {
        return id == 0x01ffc9a7 || id == 0x80ac58cd; // ERC165 + ERC721
    }

    function name() public pure returns (string memory) { return NAME; }
    function symbol() public pure returns (string memory) { return SYMBOL; }

    function balanceOf(address a) public view returns (uint256) {
        require(a != address(0), "Zero address"); return _balances[a];
    }
    function ownerOf(uint256 id) public view returns (address) {
        address o = _owners[id]; require(o != address(0), "Nonexistent token"); return o;
    }
    function getApproved(uint256 id) public view returns (address) {
        require(_owners[id] != address(0), "Nonexistent"); return _tokenApprovals[id];
    }
    function isApprovedForAll(address o, address op) public view returns (bool) {
        return _operatorApprovals[o][op];
    }

    function approve(address to, uint256 id) public {
        address from = ownerOf(id);
        require(msg.sender == from || isApprovedForAll(from, msg.sender), "Not authorized");
        _tokenApprovals[id] = to;
        emit Approval(from, to, id);
    }
    function setApprovalForAll(address op, bool approved) public {
        _operatorApprovals[msg.sender][op] = approved;
        emit ApprovalForAll(msg.sender, op, approved);
    }

    function transferFrom(address from, address to, uint256 id) public {
        _transfer(from, to, id);
    }
    function safeTransferFrom(address from, address to, uint256 id) public {
        _transfer(from, to, id);
    }

    function mintVisionFusion(address to, uint256 id, string memory visualParams, string memory provenanceHash) public onlyOwner {
        _mint(to, id);
        visualStateHash[id] = keccak256(abi.encodePacked(visualParams, provenanceHash));
        emit VisionFusionMinted(id, to, visualStateHash[id]);
    }

    function verifyVisualState(uint256 id, string memory visualParams, string memory provenanceHash) public view returns (bool) {
        return visualStateHash[id] == keccak256(abi.encodePacked(visualParams, provenanceHash));
    }

    function _mint(address to, uint256 id) internal {
        require(to != address(0), "Zero address");
        require(_owners[id] == address(0), "Already minted");
        _balances[to] += 1;
        _owners[id] = to;
        emit Transfer(address(0), to, id);
    }

    function _transfer(address from, address to, uint256 id) internal {
        require(ownerOf(id) == from, "Wrong owner");
        require(to != address(0), "Zero address");
        require(msg.sender == from || _tokenApprovals[id] == msg.sender || isApprovedForAll(from, msg.sender), "Not authorized");
        _tokenApprovals[id] = address(0);
        _balances[from] -= 1;
        _balances[to] += 1;
        _owners[id] = to;
        emit Transfer(from, to, id);
    }
}
