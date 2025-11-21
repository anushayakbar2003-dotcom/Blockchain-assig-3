class TaskManagerApp {
    constructor() {
        this.web3 = null;
        this.contract = null;
        this.account = null;
        this.contractAddress ='0x8a109725aD81D917cAfF8B63Ff4d1b96edBf65dE'; // Replace after deployment
        
        this.initializeApp();
    }

    async initializeApp() {
        // Check if MetaMask is installed
        if (typeof window.ethereum !== 'undefined') {
            this.web3 = new Web3(window.ethereum);
            await this.loadContract();
            this.bindEvents();
        } else {
            alert('Please install MetaMask to use this dApp!');
        }
    }

    async loadContract() {
        // Contract ABI
        const contractABI = [
            {
                "anonymous": false,
                "inputs": [{"indexed": false,"internalType": "uint256","name": "id","type": "uint256"}],
                "name": "TaskCompleted",
                "type": "event"
            },
            {
                "anonymous": false,
                "inputs": [
                    {"indexed": false,"internalType": "uint256","name": "id","type": "uint256"},
                    {"indexed": false,"internalType": "string","name": "content","type": "string"},
                    {"indexed": false,"internalType": "bool","name": "completed","type": "bool"}
                ],
                "name": "TaskCreated",
                "type": "event"
            },
            {
                "inputs": [],
                "name": "taskCount",
                "outputs": [{"internalType": "uint256","name": "","type": "uint256"}],
                "stateMutability": "view",
                "type": "function",
                "constant": true
            },
            {
                "inputs":[{"internalType":"uint256","name":"","type":"uint256"}],
                "name":"tasks",
                "outputs":[
                    {"internalType":"uint256","name":"id","type":"uint256"},
                    {"internalType":"string","name":"content","type":"string"},
                    {"internalType":"bool","name":"completed","type":"bool"}
                ],
                "stateMutability":"view",
                "type":"function",
                "constant": true
            },
            {
                "inputs":[{"internalType":"string","name":"_content","type":"string"}],
                "name":"createTask",
                "outputs":[],
                "stateMutability":"nonpayable",
                "type":"function"
            },
            {
                "inputs":[{"internalType":"uint256","name":"_taskId","type":"uint256"}],
                "name":"completeTask",
                "outputs":[],
                "stateMutability":"nonpayable",
                "type":"function"
            },
            {
                "inputs":[],
                "name":"getTaskCount",
                "outputs":[{"internalType":"uint256","name":"","type":"uint256"}],
                "stateMutability":"view",
                "type":"function",
                "constant": true
            },
            {
                "inputs":[{"internalType":"uint256","name":"_taskId","type":"uint256"}],
                "name":"isTaskCompleted",
                "outputs":[{"internalType":"bool","name":"","type":"bool"}],
                "stateMutability":"view",
                "type":"function",
                "constant": true
            },
            {
                "inputs":[{"internalType":"uint256","name":"_taskId","type":"uint256"}],
                "name":"getTask",
                "outputs":[
                    {"internalType":"uint256","name":"","type":"uint256"},
                    {"internalType":"string","name":"","type":"string"},
                    {"internalType":"bool","name":"","type":"bool"}
                ],
                "stateMutability":"view",
                "type":"function",
                "constant": true
            }
        ];

        if (this.contractAddress && this.contractAddress !== 'YOUR_CONTRACT_ADDRESS_HERE') {
            this.contract = new this.web3.eth.Contract(contractABI, this.contractAddress);
            document.getElementById('contractAddress').textContent = this.contractAddress;
        }
    }

    bindEvents() {
        document.getElementById('connectWallet').addEventListener('click', () => this.connectWallet());
        document.getElementById('addTask').addEventListener('click', () => this.addTask());
        document.getElementById('refreshTasks').addEventListener('click', () => this.loadTasks());
        document.getElementById('taskInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addTask();
            }
        });
    }

    async connectWallet() {
        try {
            // Request account access
            const accounts = await window.ethereum.request({ 
                method: 'eth_requestAccounts' 
            });
            
            this.account = accounts[0];
            
            // Update UI
            document.getElementById('walletAddress').textContent = 
                this.account.substring(0, 6) + '...' + this.account.substring(38);
            document.getElementById('walletInfo').classList.remove('hidden');
            document.getElementById('connectWallet').textContent = 'Connected';
            document.getElementById('connectWallet').disabled = true;
            document.getElementById('addTask').disabled = false;

            // Check network
            const chainId = await this.web3.eth.getChainId();
            this.updateNetworkInfo(chainId);

            // Load contract data
            if (this.contract) {
                await this.loadContractData();
                await this.loadTasks();
            }

            // Listen for account changes
            window.ethereum.on('accountsChanged', (accounts) => {
                if (accounts.length === 0) {
                    this.handleDisconnect();
                } else {
                    this.account = accounts[0];
                    this.updateWalletDisplay();
                }
            });

            // Listen for chain changes
            window.ethereum.on('chainChanged', (chainId) => {
                window.location.reload();
            });

        } catch (error) {
            console.error('Error connecting wallet:', error);
            alert('Error connecting to MetaMask: ' + error.message);
        }
    }

    updateNetworkInfo(chainId) {
        const networkInfo = document.getElementById('networkInfo');
        switch (chainId.toString()) {
            case '11155111': // Sepolia
                networkInfo.textContent = 'Sepolia Testnet';
                networkInfo.style.color = 'green';
                break;
            case '1': // Mainnet
                networkInfo.textContent = 'Ethereum Mainnet';
                networkInfo.style.color = 'blue';
                break;
            default:
                networkInfo.textContent = 'Unknown Network';
                networkInfo.style.color = 'red';
        }
    }

    async loadContractData() {
        try {
            const owner = await this.contract.methods.owner().call();
            const taskCount = await this.contract.methods.getTaskCount().call();
            
            document.getElementById('contractOwner').textContent = 
                owner.substring(0, 6) + '...' + owner.substring(38);
            document.getElementById('taskCount').textContent = taskCount;
            
        } catch (error) {
            console.error('Error loading contract data:', error);
        }
    }

    async addTask() {
        const taskInput = document.getElementById('taskInput');
        const content = taskInput.value.trim();
        
        if (!content) {
            alert('Please enter a task!');
            return;
        }

        if (!this.contract) {
            alert('Contract not loaded. Please check contract address.');
            return;
        }

        try {
            document.getElementById('addTask').disabled = true;
            document.getElementById('addTask').textContent = 'Adding...';

            const result = await this.contract.methods.createTask(content).send({
                from: this.account,
                gas: 300000
            });

            this.addTransaction('Task Created: ' + content, result.transactionHash);
            taskInput.value = '';
            
            // Reload tasks
            await this.loadTasks();
            await this.loadContractData();

        } catch (error) {
            console.error('Error adding task:', error);
            alert('Error adding task: ' + error.message);
        } finally {
            document.getElementById('addTask').disabled = false;
            document.getElementById('addTask').textContent = 'Add Task';
        }
    }

    async completeTask(taskId) {
        try {
            await this.contract.methods.completeTask(taskId).send({
                from: this.account,
                gas: 200000
            });

            this.addTransaction('Task Completed: ' + taskId);
            await this.loadTasks();

        } catch (error) {
            console.error('Error completing task:', error);
            alert('Error completing task: ' + error.message);
        }
    }

    async deleteTask(taskId) {
        if (!confirm('Are you sure you want to delete this task?')) {
            return;
        }

        try {
            await this.contract.methods.deleteTask(taskId).send({
                from: this.account,
                gas: 200000
            });

            this.addTransaction('Task Deleted: ' + taskId);
            await this.loadTasks();
            await this.loadContractData();

        } catch (error) {
            console.error('Error deleting task:', error);
            alert('Error deleting task: ' + error.message);
        }
    }

    async loadTasks() {
        if (!this.contract) return;

        try {
            const taskIds = await this.contract.methods.getAllTaskIds().call();
            const tasksList = document.getElementById('tasksList');
            
            if (taskIds.length === 0) {
                tasksList.innerHTML = '<p class="no-tasks">No tasks yet. Add your first task above!</p>';
                return;
            }

            let tasksHTML = '';
            
            for (const taskId of taskIds) {
                const task = await this.contract.methods.getTask(taskId).call();
                
                if (task.id !== '0') { // Check if task exists
                    const timestamp = new Date(task.timestamp * 1000).toLocaleDateString();
                    
                    tasksHTML += `
                        <div class="task-item ${task.completed ? 'completed' : ''}">
                            <div class="task-content">
                                <strong>Task #${task.id}</strong>: ${task.content}
                                <br><small>Created: ${timestamp}</small>
                            </div>
                            <div class="task-actions">
                                ${!task.completed ? 
                                    `<button class="btn btn-success" onclick="app.completeTask(${task.id})">Complete</button>` : 
                                    '<span style="color: green;">✓ Completed</span>'
                                }
                                <button class="btn btn-danger" onclick="app.deleteTask(${task.id})">Delete</button>
                            </div>
                        </div>
                    `;
                }
            }
            
            tasksList.innerHTML = tasksHTML;

        } catch (error) {
            console.error('Error loading tasks:', error);
            tasksList.innerHTML = '<p class="no-tasks">Error loading tasks. Make sure you are connected to the correct network.</p>';
        }
    }

    addTransaction(description, hash = '') {
        const transactionList = document.getElementById('transactionList');
        const transactionItem = document.createElement('li');
        
        const timestamp = new Date().toLocaleTimeString();
        let transactionText = `${timestamp} - ${description}`;
        
        if (hash) {
            transactionText += ` - TX: ${hash.substring(0, 10)}...`;
        }
        
        transactionItem.textContent = transactionText;
        
        // Add to top of list
        if (transactionList.firstChild) {
            transactionList.insertBefore(transactionItem, transactionList.firstChild);
        } else {
            transactionList.appendChild(transactionItem);
        }
        
        // Limit to 5 transactions
        while (transactionList.children.length > 5) {
            transactionList.removeChild(transactionList.lastChild);
        }
    }

    handleDisconnect() {
        document.getElementById('walletInfo').classList.add('hidden');
        document.getElementById('connectWallet').textContent = 'Connect MetaMask';
        document.getElementById('connectWallet').disabled = false;
        document.getElementById('addTask').disabled = true;
        this.account = null;
    }

    updateWalletDisplay() {
        document.getElementById('walletAddress').textContent = 
            this.account.substring(0, 6) + '...' + this.account.substring(38);
    }
}

// Initialize the app when the page loads
let app;
window.addEventListener('load', () => {
    app = new TaskManagerApp();
});

