// src/lib/models/Product.ts
import mongoose, { Schema, Document } from "mongoose";

export interface IProduct extends Document {
  name: string;
  slug?: string;
  price: number;
  image?: string;
  category?: mongoose.Types.ObjectId | string;
  description?: string;
  featured?: boolean;
  stock?: number;
}

const ProductSchema = new Schema<IProduct>({
  name: { type: String, required: true },
  slug: { type: String, index: true },
  price: { type: Number, required: true },
  image: { type: String },
  category: { type: Schema.Types.ObjectId, ref: "Category" },
  description: { type: String },
  featured: { type: Boolean, default: false },
  stock: { type: Number, default: 0 },
}, { timestamps: true });

export default (mongoose.models.Product as mongoose.Model<IProduct>) ||
  mongoose.model<IProduct>("Product", ProductSchema);
