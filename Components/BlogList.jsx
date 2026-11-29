"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { blog_data } from "@/Assets/assets";
import { BlogItem } from "./BlogItem";

const BlogList = () => {
  const [menu, setMenu] = useState("All");
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await axios.get("/api/blog");

        if (response.data.success) {
          setBlogs(response.data.blogs || []);
        }
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    };

    fetchBlogs();
  }, []);

  const allBlogs = [...blog_data, ...blogs];

  const filteredBlogs =
    menu === "All"
      ? allBlogs
      : allBlogs.filter((item) => item.category === menu);

  return (
    <>
      <div className="flex justify-center gap-6 my-10 flex-wrap">
        {["All", "Technology", "Startup", "Lifestyle"].map((item) => (
          <button
            key={item}
            onClick={() => setMenu(item)}
            className={`py-1 px-4 rounded-sm ${
              menu === item
                ? "bg-black text-white"
                : "bg-gray-200 text-black"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap justify-center gap-6 my-10">
        {filteredBlogs.map((item, index) => (
          <BlogItem
            key={item._id || item.id || index}
            id={item._id || item.id}
            title={item.title}
            description={item.description}
            image={item.image}
            category={item.category}
            author={item.author}
            authorImg={item.authorImg || "/author_img.png"}
          />
        ))}
      </div>
    </>
  );
};

export default BlogList;