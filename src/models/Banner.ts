import mongoose, { Schema, Document } from "mongoose";

export interface IBanner extends Document {
  title: string;
  image: string;
  link?: string;
  active: boolean;
}

const BannerSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    image: { type: String, required: true },
    link: { type: String },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.Banner ||
  mongoose.model<IBanner>("Banner", BannerSchema);
