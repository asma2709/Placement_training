
import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import dns from "node:dns";
import path from "node:path";
import { fileURLToPath } from "node:url";

import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import cartRoutes from "./cart/cart.routes.js";

// Load environment variables
dotenv.config({
  path: fileURLToPath(new URL("./.env", import.meta.url))
});

// DNS configuration
const dnsServers = process.env.DNS_SERVERS
  ?.split(",")
  .map((server) => server.trim())
  .filter(Boolean);

if (dnsServers?.length) {
  dns.setServers(dnsServers);
} else if (
  dns.getServers().every(
    (server) => server === "127.0.0.1" || server === "::1"
  )
) {
  dns.setServers(["1.1.1.1", "8.8.8.8"]);
}

// Create Express application
const app = express();

const PORT = process.env.PORT || 5001;

app.use(express.json());

mongoose.set("sanitizeFilter", true);

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/carts", cartRoutes);

// Home route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Authentication API is running successfully"
  });
});

// Start server
async function startServer() {
  const missingEnvironmentVariables = [
    "MONGODB_URI",
    "JWT_SECRET"
  ].filter((name) => !process.env[name]);

  if (missingEnvironmentVariables.length) {
    console.error(
      `Missing environment variables: ${missingEnvironmentVariables.join(", ")}`
    );
    process.exitCode = 1;
    return;
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB Atlas Connected");

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exitCode = 1;
  }
}

// Run server
const isMainModule =
  process.argv[1] &&
  path.resolve(fileURLToPath(import.meta.url)) ===
    path.resolve(process.argv[1]);

if (isMainModule) {
  startServer();
}

export default app;
