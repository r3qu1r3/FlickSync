import express from "express"

import { videoStream, getTorrentResults, getTorrentMagnetLink } from '../controllers/stream.controller.js'

const router = express.Router();

router.get("/video", videoStream);
router.get("/searchTorrents", getTorrentResults);
router.post("/getMagnetLink", getTorrentMagnetLink);

export default router; 
