"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import Image from "next/image";
import { assets } from "@/Assets/assets";

function BlogDetailsContent() {
    const params = useParams();
    const id = params.id;

    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;

        const fetchBlog = async () => {
            try {
                const response = await axios.get(`/api/blog?id=${id}`);

                if (response.data.success) {
                    setData(response.data.blog);
                }
            } catch (error) {
                console.error("Error fetching blog:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchBlog();
    }, [id]);

    if (loading) {
        return (
            <div className="text-center py-20">
                Loading blog...
            </div>
        );
    }

    if (!data) {
        return (
            <div className="text-center py-20">
                Blog not found.
            </div>
        );
    }

    const savedAuthorImage = data.authorImg || data.author_img;

    const authorImage =
        !savedAuthorImage ||
        savedAuthorImage === "/author_img.png" ||
        savedAuthorImage === "author_img.png"
            ? assets.profile_icon
            : savedAuthorImage;

    return (
        <main className="max-w-4xl mx-auto px-5 py-10">

            {/* Category */}
            <div className="text-center">
                <span className="bg-black text-white px-4 py-1.5 text-sm rounded">
                    {data.category}
                </span>

                {/* Title */}
                <h1 className="text-3xl sm:text-5xl font-semibold mt-6 leading-tight">
                    {data.title}
                </h1>

                {/* Author */}
                <div className="flex items-center justify-center gap-3 mt-6">
                    <Image
                        src={authorImage}
                        alt={data.author || "Author"}
                        width={45}
                        height={45}
                        className="rounded-full object-cover"
                    />

                    <div className="text-left">
                        <p className="font-medium">
                            {data.author}
                        </p>

                        <p className="text-sm text-gray-500">
                            {data.date
                                ? new Date(data.date).toLocaleDateString()
                                : ""}
                        </p>
                    </div>
                </div>
            </div>

            {/* Blog Image */}
            {data.image && (
                <div className="mt-10">
                    <img
                        src={data.image}
                        alt={data.title}
                        className="w-full max-h-[450px] object-cover rounded-lg"
                    />
                </div>
            )}

            {/* Blog Description */}
            <article
                className="blog-content"
                dangerouslySetInnerHTML={{
                    __html: data.description || "",
                }}
            />

        </main>
    );
}

export default function BlogDetails() {
    return (
        <Suspense
            fallback={
                <div className="text-center py-20">
                    Loading blog...
                </div>
            }
        >
            <BlogDetailsContent />
        </Suspense>
    );
}