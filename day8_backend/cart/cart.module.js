import Cart from "./cart.schema.js";

const editableFields = ["name", "category", "description", "price", "quantity", "image", "status"];

export async function createCart(cartData) {
    const cart = new Cart(cartData);
    return cart.save();
}

export async function getCarts() {
    return Cart.find();
}

export async function getCartById(id) {
    return Cart.findById(id);
}

export async function updateCart(id, cartData) {
    const cart = await Cart.findById(id);
    if (!cart) {
        return null;
    }

    for (const field of editableFields) {
        if (cartData[field] !== undefined) {
            cart[field] = cartData[field];
        }
    }

    return cart.save();
}

export async function deleteCart(id) {
    return Cart.findByIdAndDelete(id);
}
