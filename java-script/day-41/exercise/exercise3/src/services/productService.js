import productRepository from "../repositories/productRepository.js";

import validateProduct from "../validators/productValidator.js";

async function createProduct(data) {

    const validation = validateProduct(data);

    if (!validation.valid) {

        const error = new Error("Validation failed");

        error.statusCode = 400;

        error.details = validation.errors;

        throw error;
    }

    return await productRepository.create(data);
}

async function getAllProducts() {

    return await productRepository.findAll();
}

async function getProductById(id) {

    const product = await productRepository.findById(id);

    if (!product) {

        const error = new Error("Product not found");

        error.statusCode = 404;

        throw error;
    }

    return product;
}

export default {
    createProduct,
    getAllProducts,
    getProductById
};