import { assets } from "@/Assets/assets";
import Image from "next/image";
import React from "react";
import Link from "next/link";

export const BlogItem = ({
  title,
  description,
  image,
  category,
  id,
  author,
  authorImg,
  date,
  isPriority = false,
}) => {
  const imageSrc =
    typeof image === "string" && image.trim() !== ""
      ? image
      : image?.src || assets.blog_icon;

  const authorImage =
    !authorImg ||
    authorImg === "/author_img.png" ||
    authorImg === "author_img.png"
      ? assets.profile_icon
      : authorImg;

  return (
    <div className="max-w-[330px] sm:max-w-[300px] bg-white border border-black hover:shadow-[-7px_7px_0px_#000000] transition-all duration-300 cursor-pointer">
      <Link href={`/blogs/${id}`}>
        <Image
          src={imageSrc}
          alt={title || "Blog image"}
          width={400}
          height={400}
          loading={isPriority ? "eager" : "lazy"}
          className="border-b border-black w-full h-[200px] object-cover"
        />
      </Link>

      <p className="ml-5 mt-5 px-2 py-1 inline-block bg-black text-sm text-white">
        {category}
      </p>

      <div className="p-5">
        <h5 className="mb-2 text-lg font-medium tracking-wide text-gray-900">
          {title}
        </h5>

        <div
          className="mb-3 text-sm tracking-tight text-gray-700 line-clamp-3"
          dangerouslySetInnerHTML={{
            __html: description || "",
          }}
        />

        <div className="flex items-center gap-2 mb-4">
          <Image
            src={authorImage}
            alt={author || "Author"}
            width={30}
            height={30}
            className="rounded-full"
          />

          <div>
            <p className="text-sm font-medium">{author}</p>
            <p className="text-xs text-gray-500">
              {date ? new Date(date).toLocaleDateString() : ""}
            </p>
          </div>
        </div>

        <Link
          href={`/blogs/${id}`}
          className="inline-flex items-center py-2 font-semibold text-center"
        >
          Read More
          <Image
            src={assets.arrow}
            alt="Arrow"
            width={12}
            height={12}
            className="ml-2 w-3 h-auto"
          />
        </Link>
      </div>
    </div>
  );
};