import productController from "../controllers/productController.js";

async function productRoutes(req, res, body) {

    const { method, url } = req;

    if (method === "POST" && url === "/products") {

        await productController.createProduct(req, res, body);

        return true;
    }

    if (method === "GET" && url === "/products") {

        await productController.getAllProducts(req, res);

        return true;
    }

    const productMatch = url.match(/^\/products\/(\d+)$/);

    if (method === "GET" && productMatch) {

        await productController.getProductById(
            req,
            res,
            productMatch[1]
        );

        return true;
    }

    return false;
}

export default productRoutes;