import express from "express";
import dns from "node:dns";
import mongoose from "mongoose";
import dotenv from "dotenv";
import helmet from "helmet";
import cors from "cors";

import adminRoutes from "./routes/adminRoute.js";

dotenv.config();

const dnsServers = process.env.DNS_SERVERS
    ?.split(",")
    .map((server) => server.trim())
    .filter(Boolean);

if (dnsServers?.length) {
    dns.setServers(dnsServers);
}
 
const PORT = process.env.PORT || 5001;

const app=express();

app.use(helmet());
app.use(cors({
    origin:"http://localhost:5173"
}));

app.use(express.json());
app.use("/api/admins",adminRoutes);

app.use((error, req, res, next) => {
    console.error(error);

    if (res.headersSent) {
        return next(error);
    }

    const status = error.status || 500;
    res.status(status).json({
        message: error.message || "Internal server error"
    });
});

const startServer= async () =>{
    try{
        await mongoose.connect(process.env.MONGODB_URI);

        console.log("MongoDB Atlas Connected");

        app.listen(PORT ,() =>{
            console.log(`Server running on http://localhost:${PORT}`);
        });

    } catch(error){
        console.error("MongoDB connection failed:",error);
        process.exit(1);
    }
};

startServer();