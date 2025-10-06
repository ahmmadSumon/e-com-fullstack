import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Category from "../../../models/Category";

export async function GET() {
  await connectDB();
  const categories = await Category.find();
  return NextResponse.json(categories);
}

export async function POST(req: Request) {
  await connectDB();
  const body = await req.json();

  try {
    const category = await Category.create(body);
    return NextResponse.json(category, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create category" }, { status: 400 });
  }
}
