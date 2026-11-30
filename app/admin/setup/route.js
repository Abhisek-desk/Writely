import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/config/db";
import AdminModel from "@/lib/models/AdminModel";

export async function POST(request) {
  try {
    const setupSecret = process.env.ADMIN_SETUP_SECRET;

    if (!setupSecret) {
      return NextResponse.json(
        { success: false, message: "Admin setup is not configured." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const { name, email, password, setupSecret: providedSecret } = body;

    if (!providedSecret || providedSecret !== setupSecret) {
      return NextResponse.json(
        { success: false, message: "Invalid setup secret." },
        { status: 403 }
      );
    }

    if (!name?.trim() || !email?.trim() || !password) {
      return NextResponse.json(
        { success: false, message: "Name, email and password are required." },
        { status: 400 }
      );
    }

    if (password.length < 12) {
      return NextResponse.json(
        { success: false, message: "Password must be at least 12 characters." },
        { status: 400 }
      );
    }

    await connectDB();

    const existingAdmin = await AdminModel.findOne();

    if (existingAdmin) {
      return NextResponse.json(
        { success: false, message: "An admin account already exists." },
        { status: 403 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();
    const hashedPassword = await bcrypt.hash(password, 12);

    await AdminModel.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
    });

    return NextResponse.json(
      { success: true, message: "Admin account created successfully." },
      { status: 201 }
    );
  } catch (error) {
    console.error("Admin setup error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to create admin account." },
      { status: 500 }
    );
  }
}