// SPDX-License-Identifier: MIT
pragma solidity ^0.8.21;

contract Migrations {
    address public owner = msg.sender;

    function setCompleted(uint /*completed*/) public {
        require(msg.sender == owner, "Only owner can call this function");
    }
}
