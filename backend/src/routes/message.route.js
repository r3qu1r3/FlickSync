import express from "express"; 
import { getSidebarUsers, getUserMessages, sendMessage } from "../controllers/message.controller.js";
import { protectRoute } from "../middleware/protect.middleware.js";

const router = express.Router();

router.get("/users", protectRoute, getSidebarUsers);
router.get("/:recipientId", protectRoute, getUserMessages);

router.post("/send-message/:recipientId", protectRoute, sendMessage);
export default router; 
