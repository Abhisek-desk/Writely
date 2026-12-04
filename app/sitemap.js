import { connectDB } from "@/lib/config/db";
import BlogModel from "@/lib/models/BlogModel";

const siteUrl = "https://writely-7854.vercel.app";

export const dynamic = "force-dynamic";

export default async function sitemap() {
  const staticPages = [
    {
      url: siteUrl,
      lastModified: new Date("2026-12-04"),
      changeFrequency: "daily",
      priority: 1.0,
    },
  ];

  try {
    await connectDB();

    const blogs = await BlogModel.find({})
      .select("_id date")
      .lean();

    const blogPages = blogs.map((blog) => ({
      url: `${siteUrl}/blogs/${blog._id.toString()}`,
      lastModified: blog.date ? new Date(blog.date) : new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    }));

    return [...staticPages, ...blogPages];
  } catch (error) {
    console.error("Sitemap generation error:", error);
    return staticPages;
  }
}