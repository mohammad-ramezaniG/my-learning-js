import BankAccount from "../models/BankAccount.js";

import {
    AccountNotFoundError,
    InsufficientBalanceError,
    InvalidAccountError,
    InvalidAmountError,
    SameAccountError
} from "../errors/BankErrors.js";


export default class Bank {
    #accounts = [];
    #nextAccountNumber = 1001
    createAccount(owner , initialBalance = 0) {

        if (typeof owner !== "string" || owner.trim() === "") {
            throw new InvalidAccountError("Invalid account owner");
        }

        const account = new BankAccount(
            this.#nextAccountNumber,
            owner,
            initialBalance
        );
        
        this.#accounts.push(account)
        this.#nextAccountNumber++

        return account.getAccountInfo()
    }
    findAccount(accountNumber) {

        const account = this.#accounts.find(
            account => account.accountNumber === accountNumber
        );

        if (!account) {
            throw new AccountNotFoundError(
                `Account ${accountNumber} not found`
            );
        }

        return account;
    }
    deposit(accountNumber , amount) {
        const account = this.findAccount(accountNumber);

        return account.deposit(amount);
    }
    withdraw(accountNumber, amount) {

        const account = this.findAccount(accountNumber);

        return account.withdraw(amount);
    }
    transfer(fromAccountNumber, toAccountNumber, amount) {
        if (!Number.isFinite(amount) || amount <= 0) {
            throw new InvalidAmountError("Invalid transfer amount");
        }

        if (fromAccountNumber === toAccountNumber) {
            throw new SameAccountError();
        }

        const fromAccount = this.findAccount(fromAccountNumber);
        const toAccount = this.findAccount(toAccountNumber);

        if (fromAccount.balance < amount) {
            throw new InsufficientBalanceError("Insufficient Balance");
            
        }

        fromAccount.withdraw(amount);

        try {

            toAccount.deposit(amount);

        } catch (error) {

            fromAccount.deposit(amount);

            throw error;
        }

        return {
            from: fromAccountNumber,
            to: toAccountNumber,
            amount,
            fromBalance: fromAccount.balance,
            toBalance: toAccount.balance
        };
    }
    getAllAccounts() {

        return this.#accounts.map(
            account => account.getAccountInfo()
        );
    }
}



