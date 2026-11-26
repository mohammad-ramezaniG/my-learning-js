class BankAccount {
    constructor(owner, balance) {
        this.owner = owner;
        this.balance = balance;
    }

    deposit(amount) {
        this.balance += amount;

        console.log(`Deposited: ${amount}`);
    }

    withdraw(amount) {
        if (amount > this.balance) {
            console.log("Insufficient balance");
            return;
        }

        this.balance -= amount;

        console.log(`Withdrawn: ${amount}`);
    }

    getBalance() {
        return this.balance;
    }
}
class SavingsAccount extends BankAccount {
    constructor(owner, balance, interestRate) {
        super(owner, balance);

        this.interestRate = interestRate;
    }

    calculateInterest() {
        return this.balance * this.interestRate / 100;
    }
}

const myAccount = new SavingsAccount(
    "Mohammad",
    1000,
    5
);

myAccount.deposit(500);

myAccount.withdraw(200);

console.log(myAccount.getBalance());

console.log(myAccount.calculateInterest());


//تمرین 1
class Employee {
    constructor(name , salary) {
        this.name = name;
        this.salary = salary;
    }
    introduce() {
        console.log(`Hi, my name is ${this.name}`);
    }
    getSalary() {
        console.log(`salary : ${this.salary}`);
    }
}

class Developer extends Employee {
    constructor(name , salary , programmingLanguage) {
        super(name , salary);

        this.programmingLanguage = programmingLanguage;
    }
    code() {
        console.log(`coding with ${this.programmingLanguage}`);
    }
    introduce() {
        console.log(`Hi my name is ${this.name}
                    and i code with ${this.programmingLanguage}`);
    }
}

class Designer extends Employee {
    constructor(name , salary , designTool ) {
        super(name , salary);

        this.designTool = designTool;
    }
    design() {
        console.log(`designing with ${this.designTool}`);
    }
}

const dev1 = new Developer("Mohammad" , 2000 , "Solidity");
const des1 = new Designer("Narges", 1800 , "Figma");

dev1.code();
dev1.introduce();
dev1.getSalary();

des1.design();
des1. introduce();
des1.getSalary();

//تمرین 2
class Wallet {
    #balance
    #owner
    constructor(balance , owner) {
        this.#balance = balance;
        this.#owner = owner;
    };

    withdraw(amount) {
        if (amount > this.#balance ) {
            console.log("Insufficient balance");
            return;
        }
        if (amount <= 0) {
            console.log("Invalid amount");
            return;
        }
        this.#balance -= amount;

        console.log(`Withdrawn: ${amount}`);
    };
    deposit(amount) {
        if (amount <= 0) {
            console.log("Invalid amount");
            return;
        }

        this.#balance += amount;

        console.log(`Deposit: ${amount}`);
    };
    getBalance() {
        console.log(`Balance: ${this.#balance}`);
    };
    getOwner() {
        console.log(`the owner is ${this.#owner}`);
    };
}

//تمرین 3
 const  canSendEmail = {
    sendEmail() {
        console.log("Sending Email...");
    }
 };
 const canSendNotification = {
    sendNotification() {
        console.log("Sending Notification...");
    }
 };
 const canLogActivity = {
    logActivity() {
        console.log("Activity...");
    }
 };

 class UserAccount {
    constructor() {
        this.user = canSendEmail;
        this.notificationService = canSendNotification;
        this.activityLogger = canLogActivity;
    }
    sendEmail() {
        this.user.sendEmail();
    }
    sendNotification() {
        this.notificationService.sendNotification();
    }
    logActivity() {
        this.activityLogger.logActivity();
    }
 }

