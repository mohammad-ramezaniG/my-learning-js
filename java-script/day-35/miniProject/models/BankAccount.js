import { 
    InvalidAccountError,
    InsufficientBalanceError,
    InvalidAmountError
 } from "../errors/BankErrors.js";

export default class BankAccount {
    #owner
    #accountNumber
    #initialBalance
    constructor(accountNumber , owner , initialBalance = 0) {
        if (!Number.isInteger(accountNumber) || accountNumber <= 0) {
            throw new InvalidAccountError("Invalid account number");
        }
        if (typeof owner !== "string" || owner.trim === "") {
            throw new InvalidAccountError("Invalid account owner");
        }
        if (!Number.isFinite(initialBalance) || initialBalance < 0) {
            throw new InvalidAmountError("Invalid initial balance");
        }

        this.#accountNumber = accountNumber;
        this.#owner = owner;
        this.#initialBalance = initialBalance;
    }


    get accountNumber() {
        return this.#accountNumber;
    }
    get owner() {
        return this.#owner;
    }
    get balance() {
        return this.#initialBalance
    }


    deposit(amount) {
        if (!Number(amount) || amount <= 0) {
            throw new InvalidAmountError("Invalid amount");
        }

        this.#initialBalance += amount;

        return `${this.owner} :
newBalance : ${this.#initialBalance}`;
    }
    withdraw(amount) {

        if (!Number.isFinite(amount) || amount <= 0) {
            throw new InvalidAmountError("Withdrawal amount must be positive");
        }

        if (amount > this.#initialBalance) {
            throw new InsufficientBalanceError("Insufficient balance");
        }

        this.#initialBalance -= amount;

        return `${this.owner} :
newBalance :${this.#initialBalance}`;
    }
    getAccountInfo() {

        return {
            accountNumber: this.#accountNumber,
            owner: this.#owner,
            balance: this.#initialBalance
        };
    }    
}