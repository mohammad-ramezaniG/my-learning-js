class Wallet {
    #owner;
    #balance;
    #transactions;
    constructor(owner, balance, logger) {
        if (!Number.isFinite(balance) || balance < 0) {
            throw new Error("Invalid initial balance");
        }

        this.#owner = owner;
        this.#balance = balance;
        this.#transactions = [];

        this.logger = logger;
    }   

    deposit(amount) {
        if (amount <= 0 || !Number.isFinite(amount)) {
            console.log("wrong value");
            return;
         }
        this.#balance += amount;
        const transaction = {
            type: "deposit",
            amount
        };

        this.#transactions.push(transaction);
        this.logger.log(transaction);
    }
    withdraw(amount) {
        if (amount <= 0 || !Number.isFinite(amount)) {
            console.log("Invalid amount");
            return;
        }

        if (amount > this.#balance) {
            console.log("Insufficient balance");
            return;
        }

        this.#balance -= amount;
        const transaction = {
            type: "withdraw",
            amount
        };

        this.#transactions.push(transaction);
        this.logger.log(transaction);
    }
    getBalance() {
        console.log(`Balance: ${this.#balance}`);
    }
    getOwner() {
        console.log(`The owner: ${this.#owner}`);
        
    }
    getTransactions() {
        return this.#transactions.map(transaction => ({
            ...transaction
        }));
}

}
class EthereumWallet extends Wallet {
    #network
    constructor(owner , balance , logger , network) {
        super(owner , balance , logger);

        this.#network = network;
    }
    getNetwork() {
        console.log(`Network: ${this.#network}`);
        
    }
}
class BitcoinWallet extends Wallet {
    #network
    constructor(owner , balance , logger , network) {
        super(owner , balance , logger);

        this.#network = network;
    }
    getNetwork() {
        console.log(`Network: ${this.#network}`);
        
    }
}
const transactionLogger = {
    log(transaction) {
        console.log("Transaction logged:", transaction);
    }
};

const ethereumWallet1 = new EthereumWallet("Mohammad" , 1000 , transactionLogger , "shalgham")

ethereumWallet1.deposit(500);
ethereumWallet1.withdraw(200);
ethereumWallet1.withdraw(2000);
ethereumWallet1.getBalance();
ethereumWallet1.getNetwork();
console.log(ethereumWallet1.getTransactions());
