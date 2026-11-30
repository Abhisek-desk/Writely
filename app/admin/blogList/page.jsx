"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function BlogList() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadBlogs = async () => {
      try {
        const response = await fetch("/api/blog", {
          signal: controller.signal,
        });

        const result = await response.json();

        if (result.success) {
          setBlogs(result.blogs);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Failed to fetch blogs:", error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadBlogs();

    return () => controller.abort();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this blog?")) return;

    try {
      setDeletingId(id);

      const response = await fetch(`/api/blog?id=${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (result.success) {
        setBlogs((prev) => prev.filter((blog) => blog._id !== id));
      } else {
        alert(result.msg || "Failed to delete blog.");
      }
    } catch (error) {
      console.error("Failed to delete blog:", error);
      alert("Something went wrong.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="flex-1 p-4 sm:p-8 lg:p-12">
      <h1 className="text-2xl font-bold mb-2">Blog List</h1>
      <p className="text-gray-500 mb-8">
        Manage all your published blogs.
      </p>

      {loading ? (
        <p>Loading blogs...</p>
      ) : blogs.length === 0 ? (
        <p className="text-gray-500">No blogs found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left min-w-[800px]">
            <thead>
              <tr className="bg-gray-100 border-y border-gray-300">
                <th className="p-4">Image</th>
                <th className="p-4">Title</th>
                <th className="p-4">Author</th>
                <th className="p-4">Date</th>
                <th className="p-4">Action</th>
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

                  <td className="p-4 font-medium">
                    <Link
                      href={`/blogs/${blog._id}`}
                      className="hover:text-blue-600 hover:underline"
                    >
                      {blog.title}
                    </Link>
                  </td>

                  <td className="p-4">{blog.author}</td>

                  <td className="p-4 whitespace-nowrap">
                    {blog.date
                      ? new Date(blog.date).toLocaleDateString()
                      : "N/A"}
                  </td>

                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <Link
                        href={`/blogs/${blog._id}`}
                        className="text-blue-600 hover:underline"
                      >
                        View
                      </Link>

                      <button
                        onClick={() => handleDelete(blog._id)}
                        disabled={deletingId === blog._id}
                        className="text-red-500 hover:text-red-700 disabled:opacity-50"
                      >
                        {deletingId === blog._id
                          ? "Removing..."
                          : "Remove"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}