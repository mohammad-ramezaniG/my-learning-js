
//تمرین 1
console.log(1);

function divide(num1 , num2) {
    if (typeof num1 !== "number" || typeof num2 !== "number") {
        throw new TypeError("Wrong type of input")
    };
    if (num2 === 0) {
        throw new RangeError("secend number musnt be 0")
    };
    return num1 / num2;
}

try {
    console.log(divide(50 , 0));
} catch (error) {
    console.log(error.name);
    console.log(error.message);
    
}

//تمرین 2
console.log(2);

class noAddsingError extends Error {
    constructor(message) {
        super(message);

        this.name = "noAddsingError";
    }
}
class User {
    constructor(name , age , email) {
        if (typeof name !== "string" || name.trim() === "") {
            throw new TypeError("wrong input type for name");
        }
        if (typeof age !== "number") {
            throw new TypeError("age must be number")
        }
        if (age < 18) {
            throw new RangeError(" age must be atleast 18 ")
        }
        if (typeof email !== "string" || !email.includes("@")) {
            throw new noAddsingError("email must include @")
        }

        this.name = name;
        this.age = age;
        this.email = email;
    }
}

try {
    const user1 = new User("Nargess" , 17 , "NargessNori@gmail.com");
    console.log(user1.name);
    console.log(user1.email);
    
} catch (error) {
    console.log(error.name);
    console.log(error.message);
}

//تمرین 3
console.log(3);


class ValidationError extends Error {
    constructor(message) {
        super(message)

        this.name = "ValidationError"
    }
}
class AuthenticationError extends Error {
    constructor(message) {
        super(message)

        this.name = "AuthenticationError"
    }
}
class PermissionError extends Error {
    constructor(message) {
        super(message)

        this.name = "PermissionError"
    }
}

function login(user, password) {

    if (user.userName.trim() === "") {
        throw new ValidationError("Username must not be empty");
    }

    if (!user.checkPassword(password)) {
        throw new AuthenticationError("Wrong password");
    }

    if (user.permission === false) {
        throw new PermissionError("You don't have permission");
    }

    console.log(`${user.userName} logged in`);
}

class User2 {
    #userName;
    #password;

    constructor(userName, password, permission) {
        this.#userName = userName;
        this.#password = password;
        this.permission = permission;
    }

    get userName() {
        return this.#userName;
    }

    checkPassword(password) {
        return this.#password === password;
    }
}

const user1 = new User2("Naregess" , "shalgham1389" , true);

try {
    login(user1, "shalgham1389");

} catch (error) {

    if (error instanceof ValidationError) {
        console.log(error.message);

    } else if (error instanceof AuthenticationError) {
        console.log(error.message);

    } else if (error instanceof PermissionError) {
        console.log(error.message);

    } else {
        console.log("Unknown error:", error.message);
    }
}


//تمرین 4
console.log(4);

function functionA() {
    try {
        functionB()
    } catch (error) {
        console.log(error.message);
    };
}
function functionB() {
    functionC();
}
function functionC() {
    throw new Error("Test");
}

functionA();

//تمرین 5
console.log(5);

class WrongAmountError extends Error {
    constructor(message) {
        super(message);
        this.name = "WrongAmountError";
    }
}

class InsufficientBalanceError extends Error {
    constructor(message) {
        super(message);
        this.name = "InsufficientBalanceError";
    }
}

function processTransaction(balance, withdraw) {

    if (!Number.isFinite(withdraw) || withdraw <= 0) {
        throw new WrongAmountError("Invalid withdrawal amount");
    }

    if (!Number.isFinite(balance) || balance < 0) {
        throw new WrongAmountError("Invalid account balance");
    }

    if (withdraw > balance) {
        throw new InsufficientBalanceError("Insufficient balance");
    }

    return balance - withdraw;
}

try {

    console.log(processTransaction(500, 1000));

} catch (error) {

    console.log(error.name);
    console.log(error.message);

} finally {

    console.log("Process is done");

}