import { NextResponse } from "next/server";
import { connectDB } from "@/lib/config/db";
import BlogModel from "@/lib/models/BlogModel";
import { blog_data } from "@/Assets/assets";

const demoImages = [
    "https://images.unsplash.com/photo-1499750310107-5fef28a66643",
    "https://images.unsplash.com/photo-1455390582262-044cdead277a",
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
    "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5",
    "https://images.unsplash.com/photo-1516321497487-e288fb19713f",
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40",
    "https://images.unsplash.com/photo-1506784983877-45594efa4cbe",
    "https://images.unsplash.com/photo-1497215728101-856f4ea42174",
    "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8",
    "https://images.unsplash.com/photo-1521737711867-e3b97375f902",
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d",
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c"
];

const authorImage =
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e";

export async function POST() {
    try {
        await connectDB();

        let count = 0;

        for (let index = 0; index < blog_data.length; index++) {
            const blog = blog_data[index];

            const imageUrl = `${demoImages[index % demoImages.length]}?auto=format&fit=crop&w=1200&q=80`;

            await BlogModel.updateOne(
                { demoId: blog.id },
                {
                    $set: {
                        image: imageUrl,
                        authorImg: `${authorImage}?auto=format&fit=crop&w=100&q=80`
                    },
                    $setOnInsert: {
                        title: blog.title,
                        description: blog.description,
                        category: blog.category,
                        author: blog.author,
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
            message: "Demo blog images updated successfully",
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