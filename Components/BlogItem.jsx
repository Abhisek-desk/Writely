import { assets } from "@/Assets/assets";
import Image from "next/image";
import React from "react";
import Link from "next/link";

export const BlogItem = ({ title, description, image, category, id,authorImg = "/author_img.png" }) => {
  return (
    <div className="max-w-[330px] sm:max-w-[300px] bg-white border border-black hover:shadow-[-7px_7px_0px_#000000] transition-all duration-300 cursor-pointer">
      <Link href={`/blogs/${id}`}>
        {/* Blog Image */}
        <Image
          src={image}
          alt={title}
          width={400}
          height={400}
          className="border-b border-black w-full h-[200px] object-cover"
        />
      </Link>

      {/* Blog Category */}
      <p className="ml-5 mt-5 px-2 py-1 inline-block bg-black text-sm text-white">
        {category}
      </p>

      {/* Blog Content */}
      <div className="p-5">
        <h5 className="mb-2 text-lg font-medium tracking-wide text-gray-900">
          {title}
        </h5>

        <p className="mb-3 text-sm tracking-tight text-gray-700">
          {description}
        </p>

        {/* Read More */}
        <Link href={`/blogs/${id}`} className="inline-flex items-center py-2 font-semibold text-center">
          Read More
          <Image
            src={assets.arrow}
            alt="Arrow"
            width={12}
            height={12}
            className="ml-2"
          />
        </Link>
      </div>
    </div>
  );
};
