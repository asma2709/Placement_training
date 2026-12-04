import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { timingSafeEqual } from "node:crypto";
import User from "../model/User.js";

const router = express.Router();

function hasValidAdminInviteCode(candidate) {
    const expectedCode = process.env.ADMIN_INVITE_CODE;
    if (!expectedCode || typeof candidate !== "string") {
        return false;
    }

    const candidateBuffer = Buffer.from(candidate);
    const expectedBuffer = Buffer.from(expectedCode);
    return candidateBuffer.length === expectedBuffer.length &&
        timingSafeEqual(candidateBuffer, expectedBuffer);
}

router.post("/register", async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            role: requestedRole,
            adminInviteCode
        } = req.body || {};
        const role = requestedRole || "user";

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

        if (role === "admin" && !hasValidAdminInviteCode(adminInviteCode)) {
            return res.status(403).json({ message: "A valid admin invite code is required" });
        }

        if (password.length < 8) {
            return res.status(400).json({ message: "Password must be at least 8 characters long" });
        }

        const normalizedEmail = email.toLowerCase().trim();
        const existingUser = await User.findOne({ email: normalizedEmail });

        if (existingUser) {
            return res.status(409).json({ message: "User with this email already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 12);
        const user = await User.create({
            name,
            email: normalizedEmail,
            password: hashedPassword,
            role
        });

        return res.status(201).json({
            message: "User registered successfully",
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

        console.error("Registration failed:", error);
        return res.status(500).json({ message: "Registration failed" });
    }
});

router.post("/login", async (req, res) => {
    try {
        const { email, password, role } = req.body || {};
        if (
            typeof email !== "string" ||
            !email.trim() ||
            typeof password !== "string" ||
            !password ||
            (role !== undefined && !["user", "admin"].includes(role))
        ) {
            return res.status(400).json({
                message: "Email, password, and a valid role are required"
            });
        }

        const normalizedEmail = email.toLowerCase().trim();
        const user = await User.findOne({ email: normalizedEmail });

        if (
            !user ||
            !(await bcrypt.compare(password, user.password)) ||
            (role !== undefined && user.role !== role)
        ) {
            return res.status(401).json({ message: "Invalid email, password, or role" });
        }

        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
        );

        return res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        console.error("Login failed:", error);
        return res.status(500).json({ message: "Login failed" });
    }
});

export default router;