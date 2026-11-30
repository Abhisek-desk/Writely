import { connectDB } from "@/lib/config/db";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { put, del } from "@vercel/blob";
import BlogModel from "@/lib/models/BlogModel";
import { verifyAdminToken } from "@/lib/config/auth";

async function isAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token")?.value;

  if (!token) return false;

  const admin = await verifyAdminToken(token);
  return Boolean(admin);
}

// GET blogs
export async function GET(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (id) {
      let blog = null;

      if (/^[0-9a-fA-F]{24}$/.test(id)) {
        blog = await BlogModel.findById(id);
      }

      if (!blog && !isNaN(Number(id))) {
        blog = await BlogModel.findOne({ demoId: Number(id) });
      }

      if (!blog) {
        return NextResponse.json(
          { success: false, msg: "Blog not found" },
          { status: 404 }
        );
      }

      return NextResponse.json({
        success: true,
        blog: blog.toObject(),
      });
    }

    const blogs = await BlogModel.find({}).sort({ date: -1 });

    return NextResponse.json({
      success: true,
      blogs,
    });
  } catch (error) {
    console.error("Fetch Blog Error:", error);

    return NextResponse.json(
      { success: false, msg: "Failed to fetch blog" },
      { status: 500 }
    );
  }
}

// POST - Create blog
export async function POST(request) {
  let uploadedBlobUrl = null;

  try {
    if (!(await isAdmin())) {
      return NextResponse.json(
        { success: false, msg: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectDB();

    const formData = await request.formData();

    const title = formData.get("title")?.toString().trim();
    const description = formData.get("description")?.toString();
    const category = formData.get("category")?.toString().trim();
    const author = formData.get("author")?.toString().trim();
    const authorImg = formData.get("authorImg")?.toString().trim() || "";
    const image = formData.get("image");

    if (!title || !description || !category || !author) {
      return NextResponse.json(
        { success: false, msg: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    if (!image || typeof image === "string" || image.size === 0) {
      return NextResponse.json(
        { success: false, msg: "Please select a blog image." },
        { status: 400 }
      );
    }

    if (!image.type.startsWith("image/")) {
      return NextResponse.json(
        { success: false, msg: "Please upload a valid image." },
        { status: 400 }
      );
    }

    if (image.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { success: false, msg: "Image must be smaller than 5 MB." },
        { status: 400 }
      );
    }

    const safeFileName = image.name.replace(/[^a-zA-Z0-9._-]/g, "_");

    const blob = await put(
      `blogs/${Date.now()}-${safeFileName}`,
      image,
      {
        access: "public",
        addRandomSuffix: true,
      }
    );

    uploadedBlobUrl = blob.url;

    await BlogModel.create({
      title,
      description,
      category,
      author,
      image: blob.url,
      authorImg,
    });

    return NextResponse.json({
      success: true,
      msg: "Blog saved successfully",
    });
  } catch (error) {
    console.error("POST Blog Error:", error);

    // Remove uploaded image if MongoDB save fails.
    if (uploadedBlobUrl) {
      try {
        await del(uploadedBlobUrl);
      } catch (cleanupError) {
        console.error("Blob cleanup error:", cleanupError);
      }
    }

    return NextResponse.json(
      { success: false, msg: "Failed to save blog" },
      { status: 500 }
    );
  }
}

// DELETE blog
export async function DELETE(request) {
  try {
    if (!(await isAdmin())) {
      return NextResponse.json(
        { success: false, msg: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectDB();

    const blogId = request.nextUrl.searchParams.get("id");

    if (!blogId) {
      return NextResponse.json(
        { success: false, msg: "Blog ID is required" },
        { status: 400 }
      );
    }

    const deletedBlog = await BlogModel.findByIdAndDelete(blogId);

    if (!deletedBlog) {
      return NextResponse.json(
        { success: false, msg: "Blog not found" },
        { status: 404 }
      );
    }

    // Delete the associated image from Blob storage.
    if (deletedBlog.image?.startsWith("https://")) {
      try {
        await del(deletedBlog.image);
      } catch (blobError) {
        console.error("Blob deletion error:", blobError);
      }
    }

    return NextResponse.json({
      success: true,
      msg: "Blog deleted successfully",
    });
  } catch (error) {
    console.error("DELETE Blog Error:", error);

    return NextResponse.json(
      { success: false, msg: "Failed to delete blog" },
      { status: 500 }
    );
  }
}