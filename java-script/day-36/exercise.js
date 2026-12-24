//تمرین 1
"A"
"D"
"C"
"F"
"B"
"E"

//تمرین 2
function checkNumber(num) {
    return new Promise((resolve, reject) => {
        if (num > 0) {
            resolve("positive");
        } else {
            reject("not positive");
        }
    });
}

checkNumber(10)
    .then(result => console.log(result))
    .catch(error => console.log(error));

//تمرین 3

const promise = Promise.resolve(10);

promise
    .then((resault) => {
        return resault * 3
    })
    .then((resault) => {
        return resault + 5
    })
    .then((resault) => {
        return resault / 2
    })
    .then((resault) => {
        console.log(resault);
    })
// تمرین 4

function delay(ms) {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
}

async function getStudent() {

    await delay(2000);

    return {
        id: 1,
        name: "Ali",
        age: 20,
        score: 18
    };
}

async function main1() {
    const response = await getStudent();
    console.log(response);
}

main1();

// تمرین 5

function login(username, password) {

    return new Promise((resolve, reject) => {

        if (username === "admin" && password === "12345") {
            resolve("Logged in successfully");
        } else {
            reject(new Error("Login failed"));
        }

    });

}

async function main2() {

    try {

        const result = await login("admin", "12345");

        console.log(result);

    } catch (error) {

        console.log(error.message);

    }

}

main2();

// تمرین 6
function getUser() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("getUser");
        }, 2000);
    });
}

function getProducts() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("getProducts");
        }, 5000);
    });
}

function getOrders() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("getOrders");
        }, 3000);
    });
}

async function main3() {

    const results = await Promise.all([
        getUser(),
        getOrders(),
        getProducts()
    ]);

    console.log(results);

}

main3();
//تمرین 7
async function getUser1() {

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("HTTP Error: " + response.status);
        }

        const users = await response.json();

        return users;

    } catch (error) {

        console.log(error);
        throw error;

    }

}

async function main4() {

    const users = await getUser1();

    for (const user of users) {
        console.log(`user: ${user.name}
email: ${user.email}`);
    }

}

main4();

//تمرین 8

"Start"
"End"
"Promise 1"
"Promise 2"
"Timer 1"
"Promise inside Timer"
"Timer 2"
