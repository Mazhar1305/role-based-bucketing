import mongoose from "mongoose";

const mediaSchema = new mongoose.Schema(
  {
    size: {
      type: Number,
      required: true,
    },
    type: {
      type: String,
      required: true,
    },
    source: {
      type: String,
      default: "gallery",
    },

    perceptualHash: {
      type: String
    },

    bucket: {
      type: String,
      enum: [
        "screenshot",
        "burst_photo",
        "large_video",
        "normal_image",
        "normal_video",
        "other"
      ],
      default: "other"
    }
  }

);

export default mongoose.model("Media", mediaSchema);