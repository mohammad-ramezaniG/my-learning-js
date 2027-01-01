//Controller

import userService from "../services/userService.js";

async function createUser(req, res) {

    const user = await userService.createUser(req.body);

    res.statusCode = 201;

    res.setHeader("Content-Type", "application/json");

    res.end(JSON.stringify({
        success: true,
        data: user
    }));
}

export  {
    createUser
};

//service

import userRepository from "../repositories/userRepository.js";

async function createUser(userData) {

    if (!userData.name) {
        throw new Error("Name is required");
    }

    const user = await userRepository.create(userData);

    return user;
}

export  {
    createUser
};