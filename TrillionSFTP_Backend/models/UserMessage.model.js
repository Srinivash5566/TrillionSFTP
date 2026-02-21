import mongoose from "mongoose";

const userMessageSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    message: {
      type: String,
      default: "",
    },
    fileId: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);

export default mongoose.model("UserMessage", userMessageSchema);