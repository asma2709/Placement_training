import { jest } from "@jest/globals";
import request from "supertest";
import mongoose from "mongoose";

const carts = new Map();
const cartModule = {
    createCart: jest.fn(),
    deleteCart: jest.fn(),
    getCartById: jest.fn(),
    getCarts: jest.fn(),
    updateCart: jest.fn()
};

jest.unstable_mockModule("../cart/cart.module.js", () => cartModule);

const { default: app } = await import("../server.js");
const { default: Cart } = await import("../cart/cart.schema.js");

const validCart = {
    name: "Wireless Mouse",
    category: "Electronics",
    description: "Ergonomic wireless mouse",
    price: 25,
    quantity: 2,
    image: "https://example.com/mouse.jpg"
};

beforeEach(() => {
    carts.clear();
    jest.clearAllMocks();

    cartModule.createCart.mockImplementation(async (cartData) => {
        const cart = new Cart(cartData);
        await cart.validate();
        carts.set(cart.id, cart);
        return cart;
    });
    cartModule.getCarts.mockImplementation(async () => [...carts.values()]);
    cartModule.getCartById.mockImplementation(async (id) => carts.get(id) || null);
    cartModule.updateCart.mockImplementation(async (id, cartData) => {
        const cart = carts.get(id);
        if (!cart) {
            return null;
        }

        for (const [field, value] of Object.entries(cartData)) {
            if (["name", "category", "description", "price", "quantity", "image", "status"].includes(field) &&
                value !== undefined) {
                cart[field] = value;
            }
        }
        await cart.validate();
        return cart;
    });
    cartModule.deleteCart.mockImplementation(async (id) => {
        const cart = carts.get(id) || null;
        carts.delete(id);
        return cart;
    });
});

describe("Cart API", () => {
    test("creates a cart and calculates totalPrice", async () => {
        const response = await request(app)
            .post("/api/carts")
            .send(validCart);

        expect(response.statusCode).toBe(201);
        expect(response.body.name).toBe("Wireless Mouse");
        expect(response.body.name).not.toMatch(/^\s|\s$/);
        expect(response.body.totalPrice).toBe(50);
        expect(response.body.status).toBe("active");
    });

    test("fetches all carts", async () => {
        await cartModule.createCart(validCart);
        await cartModule.createCart({ ...validCart, name: "Keyboard" });

        const response = await request(app).get("/api/carts");

        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveLength(2);
    });

    test("fetches a cart by ID", async () => {
        const cart = await cartModule.createCart(validCart);

        const response = await request(app).get(`/api/carts/${cart._id}`);

        expect(response.statusCode).toBe(200);
        expect(response.body._id).toBe(cart.id);
    });

    test("updates cart details and recalculates totalPrice", async () => {
        const cart = await cartModule.createCart(validCart);

        const response = await request(app)
            .put(`/api/carts/${cart._id}`)
            .send({ price: 30, quantity: 3 });

        expect(response.statusCode).toBe(200);
        expect(response.body.price).toBe(30);
        expect(response.body.quantity).toBe(3);
        expect(response.body.totalPrice).toBe(90);
    });

    test("deletes a cart", async () => {
        const cart = await cartModule.createCart(validCart);

        const response = await request(app).delete(`/api/carts/${cart._id}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe("Cart deleted successfully");
        expect(carts.has(cart.id)).toBe(false);
    });

    test("rejects missing required fields", async () => {
        const response = await request(app)
            .post("/api/carts")
            .send({ name: "Incomplete item" });

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toContain("required");
    });

    test("rejects a negative price", async () => {
        const response = await request(app)
            .post("/api/carts")
            .send({ ...validCart, price: -1 });

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toContain("minimum");
    });

    test.each([0, -1, 1.5])("rejects invalid quantity %s", async (quantity) => {
        const response = await request(app)
            .post("/api/carts")
            .send({ ...validCart, quantity });

        expect(response.statusCode).toBe(400);
    });

    test("rejects an invalid cart ID", async () => {
        const response = await request(app).get("/api/carts/not-an-id");

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe("Invalid cart ID");
    });

    test("returns 404 when a cart does not exist", async () => {
        const id = new mongoose.Types.ObjectId();

        const response = await request(app).get(`/api/carts/${id}`);

        expect(response.statusCode).toBe(404);
        expect(response.body.message).toBe("Cart not found");
    });
});
