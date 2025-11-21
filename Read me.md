📝 Task Manager dApp
A decentralized task management application built on Ethereum blockchain using Truffle Suite and Ganache.

🚀 Project Overview
This dApp allows users to manage their tasks on the blockchain, providing transparency, immutability, and decentralization for task management. Built with Solidity, Truffle, and Web3.js.

📁 Project Structure
text
task-manager-dapp/
├── contracts/
│   ├── Migrations.sol
│   └── TaskManager.sol
├── migrations/
│   ├── 1_initial_migration.js
│   └── 2_deploy_taskmanager.js
├── src/
│   ├── index.html
│   ├── app.js
│   └── style.css
├── test/
│   └── taskmanager.test.js
├── truffle-config.js
├── package.json
└── README.md
🛠 Prerequisites
Node.js (v16 or higher)

npm (v8 or higher)

MetaMask browser extension

Ganache CLI or GUI

⚙️ Installation & Setup
1. Install Dependencies
bash
npm install -g truffle
npm install -g ganache-cli
2. Initialize Project
bash
mkdir task-manager-dapp
cd task-manager-dapp
truffle init
3. Install Additional Packages
bash
npm install @truffle/hdwallet-provider
🔧 Configuration
1. Smart Contract Setup
Copy your TaskManager.sol contract to the contracts/ folder.

2. Migration Script
Create migrations/2_deploy_taskmanager.js:

javascript
const TaskManager = artifacts.require("TaskManager");

module.exports = function (deployer) {
  deployer.deploy(TaskManager);
};
3. Truffle Configuration
Update truffle-config.js:

javascript
module.exports = {
  networks: {
    development: {
      host: "127.0.0.1",
      port: 7545,
      network_id: "*"
    }
  },
  compilers: {
    solc: {
      version: "0.8.19"
    }
  }
};
🚀 Deployment Commands
1. Start Ganache
bash
ganache-cli -p 7545 -d
Or use Ganache GUI on port 7545.

2. Compile Contracts
bash
truffle compile
3. Deploy Contracts
bash
truffle migrate --reset
4. Run Tests
bash
truffle test
🌐 Frontend Setup
1. File Structure
Place the provided HTML, CSS, and JavaScript files in the src/ directory.

2. Key Files:
index.html - Main interface

app.js - Web3 interaction logic

style.css - Styling

🔗 Connecting MetaMask
1. Network Configuration
Open MetaMask

Add Custom RPC Network:

Network Name: Ganache Local

RPC URL: http://127.0.0.1:7545

Chain ID: 1337

Currency Symbol: ETH

2. Import Accounts
Copy private keys from Ganache

Import into MetaMask using "Import Account"

🧪 Testing the Application
1. Start Local Blockchain
bash
ganache-cli -p 7545 -d
2. Deploy Contract
bash
truffle migrate --reset
3. Open Frontend
Open src/index.html in your browser.

4. Connect Wallet
Click "Connect MetaMask" button

Approve connection in MetaMask

5. Interact with dApp
Add new tasks using the input field

Mark tasks as completed

View transaction history

Monitor task count and contract info

📋 Available Functions
Smart Contract Functions:
addTask(string memory _content) - Add new task

getTask(uint256 _taskId) - Get task details

markCompleted(uint256 _taskId) - Mark task as completed

getTaskCount() - Get total task count

getAllTasks() - Retrieve all tasks

Frontend Features:
✅ Real-time wallet connection status

📊 Task statistics display

🎉 Confetti animation on task completion

📝 Transaction history log

👑 Contract owner identification