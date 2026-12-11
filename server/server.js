import dns from 'node:dns';
import 'dotenv/config';
import express from 'express'
import { connectDB } from './config/db.js';
import  authRoutes  from './routes/authRoutes.js'
import cors from "cors";
import doctorRoutes from "./routes/doctorRoutes.js";
import appointmentRoutes from "./routes/appointmentRoutes.js"
import adminRoutes from "./routes/adminRoutes.js"


dns.setServers(['8.8.8.8', '1.1.1.1']);
//create and configure an expressapplication
const app = express();
const PORT = process.env.PORT || 8000;


app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173'
}))
//connect to the MONGODB Database
await connectDB(process.env.MONGODB_URI);

app.use(express.json());

// This route handles all authentication and authorization 
app.use("/api/auth", authRoutes);

// This route handles all doctors endpoints.
app.use("/api/doctors", doctorRoutes);

// This route will handle all doctors appointment endpoints.
app.use("/api/appointments", appointmentRoutes);

// this route will handle all admin endpoints.
app.use("/api/admin", adminRoutes);

// this route will handle all doctors appointment endpoints. 
app.use("/api/doctors", doctorRoutes);

// test home route
app.get("/", (req, res) => res.json("Hello"))
app.get("/users", (req, res) => res.json("users loading..."))

// connect to the MONGODB Database
await connectDB(process.env.MONGODB_URI);

//
app.listen(PORT, () => {
    console.log(`SERVER is running on http://localhost:${PORT}`)
})