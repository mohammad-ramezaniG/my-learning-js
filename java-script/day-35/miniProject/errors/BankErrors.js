export class InvalidAmountError extends Error {
    constructor(message = "Invalid amount") {
        super(message);
        this.name = "InvalidAmountError";
    }
}

export class InsufficientBalanceError extends Error {
    constructor(message = "Insufficient balance") {
        super(message);
        this.name = "InsufficientBalanceError";
    }
}

export class AccountNotFoundError extends Error {
    constructor(message = "Account not found") {
        super(message);
        this.name = "AccountNotFoundError";
    }
}

export class SameAccountError extends Error {
    constructor(message = "Cannot transfer to the same account") {
        super(message);
        this.name = "SameAccountError";
    }
}

export class InvalidAccountError extends Error {
    constructor(message = "Invalid account information") {
        super(message);
        this.name = "InvalidAccountError";
    }
}