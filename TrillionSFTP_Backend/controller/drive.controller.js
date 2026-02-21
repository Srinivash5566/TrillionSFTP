import { uploadToDrive, getFileStream, getFileMeta } from "../services/drive.service.js";

import UserMessage from "../models/UserMessage.model.js";

const FOLDER_ID = "1jEG3ZbBaGtyifoaOmR27WmEDnb89HBkZ";


// =============================
// POST MESSAGE + FILE UPLOAD
// =============================
export const PostMessage = async (req, res) => {
  try {
    const { message } = req.body;

    let fileId = null;

    if (req.file) {
      fileId = await uploadToDrive(req.file, FOLDER_ID);
    }

    const newMsg = await UserMessage.create({
      userId: req.userId,     // ← from JWT
      message: message || "",
      fileId: fileId,         // ← correct field
    });

    res.json(newMsg);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



// =============================
// GET ALL MESSAGES
// =============================
export const getAllMessages = async (req, res) => {
  try {
    const messages = await UserMessage.find({
      userId: req.userId,
    }).sort({ createdAt: -1 });

    const formatted = messages.map((msg) => ({
      _id: msg._id,
      message: msg.message,
      fileId: msg.fileId,
      timestamp: msg.createdAt,
      fileId: msg.fileId
        ? `/files/files/view/${msg.fileId}`
        : null,
    }));

    res.json(formatted);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



// =============================
// VIEW FILE
// =============================
export const viewFile = async (req, res) => {
  try {
    const { fileId } = req.params;

    const message = await UserMessage.findOne({ fileId });

    if (!message) {
      return res.status(404).json({ message: "Not found" });
    }

    if (message.userId.toString() !== req.userId) {
      return res.status(403).json({ message: "Access denied" });
    }

    const meta = await getFileMeta(fileId);

    res.setHeader("Content-Type", meta.mimeType);
    res.setHeader("Content-Disposition", "inline");

    const stream = await getFileStream(fileId);
    stream.pipe(res);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};