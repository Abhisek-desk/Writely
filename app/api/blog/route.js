import { connectDB } from "@/lib/config/db";
import { NextResponse } from "next/server";
import { writeFile } from "fs/promises";
import BlogModel from "@/lib/models/BlogModel";

// API endpoint to get all blogs
export async function GET(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (id) {
      let blog = null;

      // Find by MongoDB ObjectId
      if (/^[0-9a-fA-F]{24}$/.test(id)) {
        blog = await BlogModel.findById(id);
      }

      // Find by demo ID if not found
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

// API Endpoint For Uploading Blogs
export async function POST(request) {
  try {
    await connectDB();

    const formData = await request.formData();
    const timeStamp = Date.now();

    const image = formData.get("image");

    const imageByteData = await image.arrayBuffer();
    const buffer = Buffer.from(imageByteData);

    const path = `./public/${timeStamp}_${image.name}`;

    await writeFile(path, buffer);

    const imgUrl = `/${timeStamp}_${image.name}`;
    console.log(imgUrl);

    const blogData = {
      title: `${formData.get("title")}`,
      description: `${formData.get("description")}`,
      category: `${formData.get("category")}`,
      author: `${formData.get("author")}`,
      image: `${imgUrl}`,
      authorImg: formData.get("authorImg")?.toString().trim() || "",
    };

    await BlogModel.create(blogData);
    console.log("Blog saved");

    return NextResponse.json({
      success: true,
      msg: "Blog saved successfully",
    });
  } catch (error) {
    console.error("POST Blog Error:", error);

    return NextResponse.json(
      { success: false, msg: "Failed to save blog" },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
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