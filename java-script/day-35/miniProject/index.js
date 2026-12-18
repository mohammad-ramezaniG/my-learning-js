import Bank from "./services/Bank.js";

import {
    InvalidAmountError,
    InsufficientBalanceError,
    AccountNotFoundError,
    SameAccountError,
    InvalidAccountError
} from "./errors/BankErrors.js";

const bank = new Bank();

// Create Accounts

try {

    const mohammad = bank.createAccount("Mohammad");
    const narges = bank.createAccount("Narges");

    console.log("Accounts Created:");
    console.log(mohammad);
    console.log(narges);

    const mohammadAccount = mohammad.accountNumber;
    const nargesAccount = narges.accountNumber;

    // Deposit

    console.log(bank.deposit(mohammadAccount, 5000));
    console.log(bank.deposit(nargesAccount, 3000));
    

    console.log("\nDeposits Completed");

    // Withdraw

    console.log(bank.withdraw(mohammadAccount, 1000));
    
    console.log("\nWithdrawal Completed");

    // Transfer

    console.log(bank.transfer(
        mohammadAccount,
        nargesAccount,
        2000
    ));
    
    console.log("\nTransfer Completed");

    // Check Balance

    console.log("\nFinal Balances:");

    console.log(
        "Mohammad:",
        bank.findAccount(mohammadAccount).balance
    );

    console.log(
        "Narges:",
        bank.findAccount(nargesAccount).balance
    );

    // Display All Accounts

    console.log("\nAll Accounts:");

    console.table(bank.getAllAccounts());

} catch (error) {

    if (error instanceof InvalidAmountError) {
        console.log("Invalid Amount:", error.message);

    } else if (error instanceof InsufficientBalanceError) {
        console.log("Insufficient Balance:", error.message);

    } else if (error instanceof AccountNotFoundError) {
        console.log("Account Error:", error.message);

    } else if (error instanceof SameAccountError) {
        console.log("Transfer Error:", error.message);

    } else if (error instanceof InvalidAccountError) {
        console.log("Invalid Account:", error.message);

    } else {
        console.log("Unexpected Error:", error.message);
    }

} finally {

    console.log("\nBanking Process Finished.");

}
