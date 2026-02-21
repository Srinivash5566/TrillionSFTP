import { uploadToDrive } from "../services/drive.service.js";

const FOLDER_ID = "1jEG3ZbBaGtyifoaOmR27WmEDnb89HBkZ";

export const uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file" });
    }

    const fileId = await uploadToDrive(req.file, FOLDER_ID);

    res.json({ fileId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};