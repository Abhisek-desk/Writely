import { toast } from "react-toastify";
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { assets } from "@/Assets/assets";

export default function AddProduct() {
  const [data, setData] = useState({
    title: "",
    description: "",
    category: "Technology",
    author: "",
    authorImg: "",
    image: null,
    preview: "",
    loading: false,
  });

  // Clean up preview URL
  useEffect(() => {
    return () => {
      if (data.preview) {
        URL.revokeObjectURL(data.preview);
      }
    };
  }, [data.preview]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image" && files?.[0]) {
      const previewUrl = URL.createObjectURL(files[0]);

      setData((prev) => ({
        ...prev,
        image: files[0],
        preview: previewUrl,
      }));
    } else {
      setData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!data.image) {
      alert("Please upload a thumbnail image");
      return;
    }

    try {
      setData((prev) => ({ ...prev, loading: true }));

      const formData = new FormData();

      formData.append("title", data.title);
      formData.append("description", data.description);
      formData.append("category", data.category);
      formData.append("author", data.author);
      formData.append("authorImg", data.authorImg);
      formData.append("image", data.image);

      const response = await fetch("/api/blog", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        toast.success("Blog added successfully!");

        setData({
          title: "",
          description: "",
          category: "Technology",
          author: "",
          authorImg: "",
          image: null,
          preview: "",
          loading: false,
        });

        e.target.reset();
      } else {
        alert(result.msg || "Something went wrong");
        setData((prev) => ({ ...prev, loading: false }));
      }
    } catch (error) {
      console.error(error);
      alert("Failed to add blog");
      setData((prev) => ({ ...prev, loading: false }));
    }
  };

  return (
    <div className="flex-1 p-4 sm:p-8 lg:p-12">
      <h1 className="text-2xl font-bold mb-2">Add New Blog</h1>

      <p className="text-gray-500 mb-8">Create and publish a new blog post.</p>

      <form onSubmit={handleSubmit} className="max-w-3xl flex flex-col gap-5">
        {/* Upload Thumbnail */}
        <div>
          <p className="font-medium mb-3">Upload Thumbnail</p>

          <label htmlFor="image" className="cursor-pointer inline-block">
            <Image
              src={data.preview || assets.upload_area}
              alt="Upload Thumbnail"
              width={300}
              height={180}
              unoptimized
              className="w-48 h-32 object-cover border border-gray-300 p-1"
            />

            <p className="text-sm text-gray-500 mt-2">
              {data.image ? data.image.name : "Click to upload thumbnail"}
            </p>
          </label>

          <input
            type="file"
            id="image"
            name="image"
            accept="image/*"
            onChange={handleChange}
            hidden
          />
        </div>

        {/* Blog Title */}
        <div>
          <label className="block font-medium mb-2">Blog Title</label>

          <input
            type="text"
            name="title"
            placeholder="Enter blog title"
            value={data.title}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 p-3 outline-none focus:border-black"
          />
        </div>

        {/* Blog Description */}
        <div>
          <label className="block font-medium mb-2">Blog Description</label>

          <textarea
            name="description"
            placeholder="Write your blog description"
            value={data.description}
            onChange={handleChange}
            required
            rows={7}
            className="w-full border border-gray-300 p-3 outline-none focus:border-black resize-none"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block font-medium mb-2">Category</label>

          <select
            name="category"
            value={data.category}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 outline-none"
          >
            <option value="Technology">Technology</option>
            <option value="Startup">Startup</option>
            <option value="Lifestyle">Lifestyle</option>
            <option value="Finance">Finance</option>
            <option value="Food">Food</option>
          </select>
        </div>

        {/* Author Name */}
        <div>
          <label className="block font-medium mb-2">Author Name</label>

          <input
            type="text"
            name="author"
            placeholder="Enter author name"
            value={data.author}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 p-3 outline-none focus:border-black"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={data.loading}
          className="bg-black text-white py-3 px-6 font-medium hover:bg-gray-800 disabled:bg-gray-400 transition-all"
        >
          {data.loading ? "Adding Blog..." : "Add Blog"}
        </button>
      </form>
    </div>
  );
}
