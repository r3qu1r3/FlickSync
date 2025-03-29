import express from "express"; 
import { protectRoute } from "../middleware/protect.middleware.js";
import { acceptFriendRequest } from "../controllers/friends.controller.js";

import { sendFriendRequest, getFriends } from "../controllers/friends.controller.js";

const router = express.Router();

router.get("/friends", protectRoute, getFriends);

router.post("/friendRequest", protectRoute, sendFriendRequest);
router.post("/acceptFriendRequest", protectRoute, acceptFriendRequest);

export default router; 
