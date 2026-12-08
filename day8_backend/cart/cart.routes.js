import express from "express";
import mongoose from "mongoose";
import {
    createCart,
    deleteCart,
    getCartById,
    getCarts,
    updateCart
} from "./cart.module.js";

const router = express.Router();
const editableFields = ["name", "category", "description", "price", "quantity", "image", "status"];

function isValidationError(error) {
    return error.name === "ValidationError" || error.name === "CastError";
}

router.post("/", async (req, res) => {
    try {
        const cart = await createCart(req.body || {});
        return res.status(201).json(cart);
    } catch (error) {
        if (isValidationError(error)) {
            return res.status(400).json({ message: error.message });
        }
        console.error("Cart creation failed:", error);
        return res.status(500).json({ message: "Cart creation failed" });
    }
});

router.get("/", async (req, res) => {
    try {
        return res.status(200).json(await getCarts());
    } catch (error) {
        console.error("Cart retrieval failed:", error);
        return res.status(500).json({ message: "Cart retrieval failed" });
    }
});

router.get("/:id", async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ message: "Invalid cart ID" });
    }

    try {
        const cart = await getCartById(req.params.id);
        if (!cart) {
            return res.status(404).json({ message: "Cart not found" });
        }
        return res.status(200).json(cart);
    } catch (error) {
        console.error("Cart retrieval failed:", error);
        return res.status(500).json({ message: "Cart retrieval failed" });
    }
});

router.put("/:id", async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ message: "Invalid cart ID" });
    }

    const cartData = req.body || {};
    if (!editableFields.some((field) => cartData[field] !== undefined)) {
        return res.status(400).json({ message: "No valid fields provided" });
    }

    try {
        const cart = await updateCart(req.params.id, cartData);
        if (!cart) {
            return res.status(404).json({ message: "Cart not found" });
        }
        return res.status(200).json(cart);
    } catch (error) {
        if (isValidationError(error)) {
            return res.status(400).json({ message: error.message });
        }
        console.error("Cart update failed:", error);
        return res.status(500).json({ message: "Cart update failed" });
    }
});

router.delete("/:id", async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ message: "Invalid cart ID" });
    }

    try {
        const cart = await deleteCart(req.params.id);
        if (!cart) {
            return res.status(404).json({ message: "Cart not found" });
        }
        return res.status(200).json({ message: "Cart deleted successfully" });
    } catch (error) {
        console.error("Cart deletion failed:", error);
        return res.status(500).json({ message: "Cart deletion failed" });
    }
});

export default router;
