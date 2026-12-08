import { jest } from "@jest/globals";
import express from "express";
import request from "supertest";
import bcrypt from "bcrypt";

const mockUser = {
    findOne: jest.fn(),
    create: jest.fn()
};

jest.unstable_mockModule("../model/User.js", () => ({
    default: mockUser
}));

const { default: authRoutes } = await import("../routes/authRoutes.js");

const app = express();
app.use(express.json());
app.use("/api/auth", authRoutes);

describe("POST /api/auth/register", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test("registers a user and returns the public user fields", async () => {
        mockUser.findOne.mockResolvedValue(null);
        mockUser.create.mockImplementation(async (user) => ({
            _id: "user-123",
            ...user
        }));

        const response = await request(app)
            .post("/api/auth/register")
            .send({
                name: "Test User",
                email: "  TEST@example.com ",
                password: "password123"
            });

        expect(response.status).toBe(201);
        expect(response.body).toEqual({
            message: "User registered successfully",
            user: {
                id: "user-123",
                name: "Test User",
                email: "test@example.com",
                role: "user"
            }
        });

        const [createdUser] = mockUser.create.mock.calls[0];
        expect(createdUser.email).toBe("test@example.com");
        expect(await bcrypt.compare("password123", createdUser.password)).toBe(true);
    });

    test("rejects requests missing required fields", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({ name: "Test User" });

        expect(response.status).toBe(400);
        expect(mockUser.findOne).not.toHaveBeenCalled();
        expect(mockUser.create).not.toHaveBeenCalled();
    });

    test("rejects an email that is already registered", async () => {
        mockUser.findOne.mockResolvedValue({ _id: "existing-user" });

        const response = await request(app)
            .post("/api/auth/register")
            .send({
                name: "Test User",
                email: "test@example.com",
                password: "password123"
            });

        expect(response.status).toBe(409);
        expect(response.body.message).toBe("User with this email already exists");
        expect(mockUser.create).not.toHaveBeenCalled();
    });
});
