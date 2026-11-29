"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

export default function BlogList() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBlogs = async () => {
    try {
      const response = await fetch("/api/blog");
      const result = await response.json();

      if (result.success) {
        setBlogs(result.blogs);
      }
    } catch (error) {
      console.error("Failed to fetch blogs:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <div className="flex-1 p-4 sm:p-8 lg:p-12">
      <h1 className="text-2xl font-bold mb-2">Blog List</h1>
      <p className="text-gray-500 mb-8">Manage all your published blogs.</p>

      {loading ? (
        <p>Loading blogs...</p>
      ) : blogs.length === 0 ? (
        <p className="text-gray-500">No blogs found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left min-w-[650px]">
            <thead>
              <tr className="bg-gray-100 border-y border-gray-300">
                <th className="p-4">Image</th>
                <th className="p-4">Title</th>
                <th className="p-4">Category</th>
                <th className="p-4">Author</th>
              </tr>
            </thead>

            <tbody>
              {blogs.map((blog) => (
                <tr key={blog._id} className="border-b border-gray-200">
                  <td className="p-4">
                    {blog.image && (
                      <Image
                        src={blog.image}
                        alt={blog.title}
                        width={80}
                        height={55}
                        unoptimized
                        className="w-20 h-14 object-cover"
                      />
                    )}
                  </td>

                  <td className="p-4 font-medium">{blog.title}</td>
                  <td className="p-4">{blog.category}</td>
                  <td className="p-4">{blog.author}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}