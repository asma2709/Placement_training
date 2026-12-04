import express from "express";
import mongoose from "mongoose";
import Product from "../models/Product.js";

const router = express.Router();

function validateProductId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid product ID" });
  }

  next();
}

function requireJsonObject(req, res) {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    res.status(400).json({ message: "Send a JSON object with Content-Type: application/json" });
    return false;
  }

  return true;
}

router.post("/", async (req, res, next) => {
  if (!requireJsonObject(req, res)) {
    return;
  }

  try {
    const { name, price, category, stock, availability } = req.body;
    const product = await Product.create({ name, price, category, stock, availability });
    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
});


router.get("/", async (req, res, next) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
});

router.get("/:id", validateProductId, async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
  } catch (error) {
    next(error);
  }
});

router.put("/:id", validateProductId, async (req, res, next) => {
  if (!requireJsonObject(req, res)) {
    return;
  }

  try {
    const { name, price, category, stock, availability } = req.body;
    const updates = {};

    if (name !== undefined) updates.name = name;
    if (price !== undefined) updates.price = price;
    if (category !== undefined) updates.category = category;
    if (stock !== undefined) updates.stock = stock;
    if (availability !== undefined) updates.availability = availability;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: "Provide at least one product field to update" });
    }

    const product = await Product.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", validateProductId, async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    next(error);
  }
});

export default router;
