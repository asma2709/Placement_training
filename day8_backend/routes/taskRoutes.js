import express from "express";
import mongoose from "mongoose";
import Task from "../model/Task.js";

const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const { title, description, status = "Pending", priority = "Medium" } = req.body || {};

        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({ message: "Title is required" });
        }
        if (!["Pending", "In Progress", "Completed"].includes(status)) {
            return res.status(400).json({ message: "Invalid status" });
        }
        if (!["Low", "Medium", "High"].includes(priority)) {
            return res.status(400).json({ message: "Invalid priority" });
        }

        const task = await Task.create({ title: title.trim(), description, status, priority });
        return res.status(201).json(task);
    } catch (error) {
        console.error("Task creation failed:", error);
        return res.status(500).json({ message: "Task creation failed" });
    }
});

router.get("/", async (req, res) => {
    try {
        const filter = {};
        if (req.query.status !== undefined) {
            filter.status = req.query.status;
        }
        return res.status(200).json(await Task.find(filter));
    } catch (error) {
        console.error("Task retrieval failed:", error);
        return res.status(500).json({ message: "Task retrieval failed" });
    }
});

router.get("/:id", async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ message: "Invalid task ID" });
    }

    try {
        const task = await Task.findById(req.params.id);
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }
        return res.status(200).json(task);
    } catch (error) {
        console.error("Task retrieval failed:", error);
        return res.status(500).json({ message: "Task retrieval failed" });
    }
});

router.put("/:id", async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ message: "Invalid task ID" });
    }

    const allowedFields = ["title", "description", "status", "priority"];
    const updates = {};
    for (const field of allowedFields) {
        if (req.body?.[field] !== undefined) {
            updates[field] = req.body[field];
        }
    }

    if (Object.keys(updates).length === 0) {
        return res.status(400).json({ message: "No valid fields provided" });
    }
    if (updates.title !== undefined && (typeof updates.title !== "string" || !updates.title.trim())) {
        return res.status(400).json({ message: "Title is required" });
    }
    if (updates.status !== undefined && !["Pending", "In Progress", "Completed"].includes(updates.status)) {
        return res.status(400).json({ message: "Invalid status" });
    }
    if (updates.priority !== undefined && !["Low", "Medium", "High"].includes(updates.priority)) {
        return res.status(400).json({ message: "Invalid priority" });
    }
    if (typeof updates.title === "string") {
        updates.title = updates.title.trim();
    }

    try {
        const task = await Task.findByIdAndUpdate(req.params.id, updates, {
            returnDocument: "after",
            runValidators: true
        });
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }
        return res.status(200).json(task);
    } catch (error) {
        console.error("Task update failed:", error);
        return res.status(500).json({ message: "Task update failed" });
    }
});

router.delete("/:id", async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ message: "Invalid task ID" });
    }

    try {
        const task = await Task.findByIdAndDelete(req.params.id);
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }
        return res.status(200).json({ message: "Task deleted successfully" });
    } catch (error) {
        console.error("Task deletion failed:", error);
        return res.status(500).json({ message: "Task deletion failed" });
    }
});

export default router;
