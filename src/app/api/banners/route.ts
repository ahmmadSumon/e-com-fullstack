import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Banner from ".././../../models/Banner";

export async function GET() {
  await connectDB();
  const banners = await Banner.find({ active: true });
  return NextResponse.json(banners);
}

export async function POST(req: Request) {
  await connectDB();
  const body = await req.json();

  try {
    const banner = await Banner.create(body);
    return NextResponse.json(banner, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create banner" }, { status: 400 });
  }
}
