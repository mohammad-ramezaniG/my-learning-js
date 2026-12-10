import UserName from "./user.js";

const user1 = new UserName(
    "Mohammad",
    19,
    "shalgham@gmail.com"
);

const user2 = new UserName(
    "Nargess",
    16,
    "hanasam@gmail.com"
);

user1.introduce();
user2.introduce();

console.log(user1.isAdult());
console.log(user2.isAdult());