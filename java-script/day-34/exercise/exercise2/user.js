export default class UserName {
    constructor(name , age ,email) {
        this.age = age;
        this.name = name; 
        this.email = email;
    }
    introduce() {
        console.log(
            `My name is ${this.name} and I am ${this.age} years old.`
        );
    }

    isAdult() {
        return this.age >= 18;
    }
}

