// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract hello {
    string public message;
    address public owner;
    uint256 public count;
    
    event MessageUpdated(string newMessage, address updatedBy);
    event CountIncremented(uint256 newCount);
    
    constructor() {
        message = "Hello, World HEX!";
        owner = msg.sender;
        count = 0;
    }
    
    function setMessage(string calldata _message) external {
        message = _message;
        emit MessageUpdated(_message, msg.sender);
    }
    
    function getMessage() external view returns (string memory) {
        return message;
    }
    
    function increment() external {
        count += 1;
        emit CountIncremented(count);
    }
    
    function getCount() external view returns (uint256) {
        return count;
    }
    
    function getOwner() external view returns (address) {
        return owner;
    }
}
