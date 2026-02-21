import express from "express";
import multer from "multer";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { uploadFile } from "../controller/upload.controller.js";

const router = express.Router();

const upload = multer({ dest: "uploads/" });

router.post("/upload", verifyToken, upload.single("file"), uploadFile);

export default router;