import productService from "../services/productService.js";

async function createProduct(req, res, body) {

    const product = await productService.createProduct(body);

    res.writeHead(201, {
        "Content-Type": "application/json"
    });

    res.end(JSON.stringify({
        success: true,
        message: "Product created successfully",
        data: product
    }));
}

async function getAllProducts(req, res) {

    const products = await productService.getAllProducts();

    res.writeHead(200, {
        "Content-Type": "application/json"
    });

    res.end(JSON.stringify({
        success: true,
        data: products
    }));
}

async function getProductById(req, res, id) {

    const product = await productService.getProductById(id);

    res.writeHead(200, {
        "Content-Type": "application/json"
    });

    res.end(JSON.stringify({
        success: true,
        data: product
    }));
}

export default {
    createProduct,
    getAllProducts,
    getProductById
};