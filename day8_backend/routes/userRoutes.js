import express from "express";
import bcrypt from "bcrypt";

import authMiddleware from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";
import User from "../model/User.js";

const router = express.Router();

router.post("/", authMiddleware, authorizeRoles("admin"), async (req, res) => {
    try {
        const { name, email, password, role } = req.body || {};

        if (
            typeof name !== "string" ||
            !name.trim() ||
            typeof email !== "string" ||
            !email.trim() ||
            typeof password !== "string" ||
            !password ||
            !["user", "admin"].includes(role)
        ) {
            return res.status(400).json({
                message: "Name, email, password, and a valid role are required"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({ message: "Password must be at least 8 characters long" });
        }

        const normalizedEmail = email.toLowerCase().trim();
        const existingUser = await User.findOne({ email: normalizedEmail });
        if (existingUser) {
            return res.status(409).json({ message: "User with this email already exists" });
        }

        const user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: await bcrypt.hash(password, 12),
            role
        });

        return res.status(201).json({
            message: "User created successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: "Email already registered" });
        }

        console.error("User creation failed:", error);
        return res.status(500).json({ message: "User creation failed" });
    }
});

router.get("/profile", authMiddleware, (req, res) =>{

    res.status(200).json({
        message:"Profile fetched successfully",
        user:req.user
    });
});

//ADMIN-ONLY ROUTE

router.get("/admin",authMiddleware, authorizeRoles("admin"),
(req,res) =>{
    res.status(200).json({
        message:"Admin route accessed successfully",
        user:req.user
    });
}
);

//MEMBER -ONLY ROUTE
router.get("/member",authMiddleware, authorizeRoles("user"),
(req,res) =>{
    res.status(200).json({
        message:"Member route accessed successfully",
        user:req.user
    });
}
);

export default router;