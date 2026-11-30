"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { BlogItem } from "./BlogItem";

const BlogList = () => {
  const [menu, setMenu] = useState("All");
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await axios.get("/api/blog");

        if (response.data.success && Array.isArray(response.data.blogs)) {
          setBlogs(response.data.blogs);
        }
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  const filteredBlogs =
    menu === "All"
      ? blogs
      : blogs.filter(
          (item) => item.category?.toLowerCase() === menu.toLowerCase(),
        );

  return (
    <>
      <div className="flex justify-center gap-6 my-10 flex-wrap">
        {["All", "Technology", "Startup", "Lifestyle"].map((item) => (
          <button
            key={item}
            onClick={() => setMenu(item)}
            className={`py-1 px-4 rounded-sm ${
              menu === item ? "bg-black text-white" : "bg-gray-200 text-black"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div id="blog-list" className="flex flex-wrap justify-center gap-6 my-10">
        {loading ? (
          <p>Loading blogs...</p>
        ) : filteredBlogs.length > 0 ? (
          filteredBlogs.map((item, index) => (
            <BlogItem
              key={item._id || item.id || index}
              id={item._id || item.id}
              title={item.title}
              description={item.description}
              image={item.image}
              category={item.category}
              author={item.author}
              authorImg={item.authorImg || item.author_img || ""}
              date={item.date}
              isPriority={index === 0}
            />
          ))
        ) : (
          <p className="text-gray-500">No blogs found.</p>
        )}
      </div>
    </>
  );
};

export default BlogList;
