import mongoose, { Schema, Document, Model } from "mongoose";

export interface IPortfolio extends Document {
  title: string;
  location: string;
  imageUrl: string;
  slug: string;
  isFeatured: boolean;
  buttonText?: string;
  buttonLink?: string;
  createdAt: Date;
}

const PortfolioSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    location: { type: String, required: true },
    imageUrl: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    isFeatured: { type: Boolean, default: false },
    buttonText: { type: String, default: "See Full Project" },
    buttonLink: { type: String },
  },
  { timestamps: true }
);

export const Portfolio: Model<IPortfolio> =
  mongoose.models.Portfolio ||
  mongoose.model<IPortfolio>("Portfolio", PortfolioSchema);
