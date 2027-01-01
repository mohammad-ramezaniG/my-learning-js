const products = [];

async function create(data) {

    const product = {
        id: Date.now(),
        name: data.name,
        price: data.price
    };

    products.push(product);

    return product;
}

async function findAll() {

    return products;
}

async function findById(id) {

    return products.find(product => product.id === Number(id));
}

export default {
    create,
    findAll,
    findById
};