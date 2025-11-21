// contractABI.js

const contractABI = [
    {
        "inputs": [{"internalType": "string","name": "_taskName","type": "string"}],
        "name": "addTask",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [{"internalType": "uint256","name": "_index","type": "uint256"}],
        "name": "deleteTask",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "getMyTasks",
        "outputs": [{
            "components": [
                {"internalType": "string","name": "taskName","type": "string"},
                {"internalType": "bool","name": "isCompleted","type": "bool"}
            ],
            "internalType": "struct TaskManager.Task[]",
            "name": "",
            "type": "tuple[]"
        }],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [{"internalType": "uint256","name": "_index","type": "uint256"}],
        "name": "toggleComplete",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    }
];

const contractAddress = "0xfFcf33D0F0473258bd69ee95229847c7d61ad540";
