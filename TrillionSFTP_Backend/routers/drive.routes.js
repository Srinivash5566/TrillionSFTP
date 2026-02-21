import express from "express";
import { PostMessage, getAllMessages, viewFile } 
from "../controller/drive.controller.js";

import { verifyToken } from "../middlewares/auth.middleware.js";
import multer from "multer";

const router = express.Router();

const upload = multer({ dest: "uploads/" });

// upload message + file
router.post("/messages", verifyToken, upload.single("file"), PostMessage);

router.get("/messages", verifyToken, getAllMessages);
router.get("/files/view/:fileId", verifyToken, viewFile);

export default router;