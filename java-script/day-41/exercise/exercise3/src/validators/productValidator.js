function validateProduct(data) {

    const errors = [];

    if (
        typeof data.name !== "string" ||
        !data.name.trim()
    ) {
        errors.push("Product name is required");
    }

    if (
        typeof data.price !== "number" ||
        !Number.isFinite(data.price) ||
        data.price <= 0
    ) {
        errors.push("Price must be a positive number");
    }

    return {
        valid: errors.length === 0,
        errors
    };
}

export default validateProduct;