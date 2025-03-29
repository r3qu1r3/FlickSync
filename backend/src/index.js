import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import path from "path";

dotenv.config();

import { databaseConnection } from "./database.db.js";
import { app, server } from './lib/socket.js';

import authenticationRoutes from "./routes/authentication.route.js";
import messageRoutes from "./routes/message.route.js";
import friendsRoutes from './routes/friends.route.js'
import streamRoutes from './routes/stream.route.js'

const ENV = process.env; 
const PORT = ENV.PORT; 
const __dirname = path.resolve();


app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

app.use('/api/stream', streamRoutes)
app.use("/api/authenticate", authenticationRoutes);
app.use("/api/messages", messageRoutes);
app.use('/api/friends', friendsRoutes)

if (ENV.NODE_ENV == "production")
    app.use(express.static(path.join(__dirname, "../frontend/dist")))
    app.get("*", (req, res) => {
        res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"))
    })


server.listen(PORT, () => console.log("App is listening..."))