import { connectDB } from "@/lib/config/db";
import { NextResponse } from "next/server";
import EmailModel from "@/lib/models/EmailModel";

// POST: Subscribe email
export async function POST(request) {
  try {
    await connectDB();

    const { email } = await request.json();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, msg: "Please enter a valid email address" },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingEmail = await EmailModel.findOne({
      email: normalizedEmail,
    });

    if (existingEmail) {
      return NextResponse.json(
        { success: false, msg: "Email is already subscribed" },
        { status: 409 }
      );
    }

    await EmailModel.create({
      email: normalizedEmail,
    });

    return NextResponse.json({
      success: true,
      msg: "Subscribed successfully!",
    });
  } catch (error) {
    console.error("Email Subscription Error:", error);

    return NextResponse.json(
      { success: false, msg: "Failed to subscribe" },
      { status: 500 }
    );
  }
}

// GET: Fetch all subscribed emails
export async function GET() {
  try {
    await connectDB();

    const emails = await EmailModel.find({}).sort({ date: -1 });

    return NextResponse.json({
      success: true,
      emails,
    });
  } catch (error) {
    console.error("Fetch Emails Error:", error);

    return NextResponse.json(
      { success: false, msg: "Failed to fetch emails" },
      { status: 500 }
    );
  }
}

// DELETE: Remove a subscriber
export async function DELETE(request) {
  try {
    await connectDB();

    const id = request.nextUrl.searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { success: false, msg: "Subscriber ID is required" },
        { status: 400 }
      );
    }

    const deletedEmail = await EmailModel.findByIdAndDelete(id);

    if (!deletedEmail) {
      return NextResponse.json(
        { success: false, msg: "Subscriber not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      msg: "Subscriber deleted successfully",
    });
  } catch (error) {
    console.error("Delete Subscriber Error:", error);

    return NextResponse.json(
      { success: false, msg: "Failed to delete subscriber" },
      { status: 500 }
    );
  }
}