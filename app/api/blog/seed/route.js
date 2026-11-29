import { NextResponse } from "next/server";
import { connectDB } from "@/lib/config/db";
import BlogModel from "@/lib/models/BlogModel";
import { blog_data } from "@/Assets/assets";

export async function POST() {
    try {
        await connectDB();

        let count = 0;

        for (const blog of blog_data) {
            const imageUrl =
                typeof blog.image === "string"
                    ? blog.image
                    : blog.image.src;

            await BlogModel.updateOne(
                { demoId: blog.id },
                {
                    $setOnInsert: {
                        title: blog.title,
                        description: blog.description,
                        category: blog.category,
                        author: blog.author,
                        image: imageUrl,
                        authorImg: "/author_img.png",
                        date: new Date(blog.date),
                        demoId: blog.id
                    }
                },
                { upsert: true }
            );

            count++;
        }

        return NextResponse.json({
            success: true,
            message: "Demo blogs migrated successfully",
            total: count
        });

    } catch (error) {
        console.error("Migration Error:", error);

        return NextResponse.json({
            success: false,
            message: "Migration failed",
            error: error.message
        }, { status: 500 });
    }
}