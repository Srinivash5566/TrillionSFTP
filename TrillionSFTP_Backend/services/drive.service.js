import { google } from "googleapis";
import path from "path";
import fs from "fs";

// 🔹 GOOGLE AUTH
const auth = new google.auth.GoogleAuth({
  keyFile: path.join(process.cwd(), "config/trillionsft-07e3269d5f9c.json"),
  scopes: ["https://www.googleapis.com/auth/drive"],
});

const drive = google.drive({ version: "v3", auth });


// ===============================
// 🔹 UPLOAD FILE
// ===============================
export const uploadToDrive = async (file, folderId) => {
  try {
    const response = await drive.files.create({
      requestBody: {
        name: file.originalname,
        parents: [folderId],
      },
      media: {
        mimeType: file.mimetype,
        body: fs.createReadStream(file.path),
      },
      fields: "id",
    });

    // delete temp file after upload
    fs.unlinkSync(file.path);

    return response.data.id;
  } catch (err) {
    throw new Error("Drive upload error: " + err.message);
  }
};


// ===============================
// 🔹 GET FILE STREAM (VIEW FILE)
// ===============================
export const getFileStream = async (fileId) => {
  try {
    const response = await drive.files.get(
      {
        fileId,
        alt: "media",
      },
      { responseType: "stream" }
    );

    return response.data;
  } catch (err) {
    throw new Error("Drive stream error: " + err.message);
  }
};


// ===============================
// 🔹 GET FILE METADATA
// (needed to set content-type)
// ===============================
export const getFileMeta = async (fileId) => {
  try {
    const response = await drive.files.get({
      fileId,
      fields: "mimeType,name",
    });

    return response.data;
  } catch (err) {
    throw new Error("Drive meta error: " + err.message);
  }
};


// ===============================
// 🔹 DELETE FILE
// ===============================
export const deleteFromDrive = async (fileId) => {
  try {
    await drive.files.delete({ fileId });
  } catch (err) {
    throw new Error("Drive delete error: " + err.message);
  }
};