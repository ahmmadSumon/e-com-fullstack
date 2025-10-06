import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Product from "../../../models/Product";

// GET all products
export async function GET() {
  await connectDB();
  const products = await Product.find().populate("category");
  return NextResponse.json(products);
}

// POST create product
export async function POST(req: Request) {
  await connectDB();
  const body = await req.json();

  try {
    const product = await Product.create(body);
    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create product" }, { status: 400 });
  }
}
