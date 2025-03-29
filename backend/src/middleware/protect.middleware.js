import jwt from "jsonwebtoken";
import dotenv from "dotenv";

import User from '../models/user.model.js'

dotenv.config();

export const protectRoute = async (req, res, next) => {
    try {
        const token = req.cookies.token; 
        if (!token) return res.status(401).json({ message: "Unauthorized." }); 

        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        if (!decodedToken) return res.status(401).json({ message: "Unauthorized." });

        const user = await User.getUserFromId(decodedToken.userId);
        if (!user) return res.status(404).json({ message: "Couldn't find user." });

        req.user = user.getSessionProfile(); 
        
        next();
    } catch (err) {
        console.error("Route Protection Error: ", err); 
        res.status(500).json({ message: "Internal Server error." });
    };
};