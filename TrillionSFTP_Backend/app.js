import express from "express";
import dotenv from "dotenv";
import dbconnect from "./db.js";
import cors from "cors";

import authRouter from "./routers/auth.route.js";
import driveRouter from "./routers/drive.routes.js";
import uploadRouter from "./routers/upload.route.js";

dotenv.config();
dbconnect();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/auth", authRouter);
app.use("/files", driveRouter);
app.use("/files", uploadRouter);

export default app;