import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "../../../models/User";
import bcrypt from "bcryptjs";

export async function GET() {
  await connectDB();
  const users = await User.find().select("-password");
  return NextResponse.json(users);
}

export async function POST(req: Request) {
  await connectDB();
  const { name, email, password, role } = await req.json();

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword, role });
    return NextResponse.json(user, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create user" }, { status: 400 });
  }
}
