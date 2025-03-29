import express from "express"; 
import { login, signup, logout, verifySession } from "../controllers/authenticate.controller.js";
import { protectRoute } from "../middleware/protect.middleware.js";

const router = express.Router(); 

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);

// router.put("/update-profile", protectRoute, updateProfile);

router.get("/verifyAuth", protectRoute, verifySession);

export default router;