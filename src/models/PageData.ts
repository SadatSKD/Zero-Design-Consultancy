import mongoose from "mongoose";

const PageDataSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
    },
    texts: {
      type: Map,
      of: String,
      default: {},
    },
    images: {
      type: Map,
      of: String,
      default: {},
    },
  },
  { timestamps: true }
);

export const PageData =
  mongoose.models.PageData || mongoose.model("PageData", PageDataSchema);
