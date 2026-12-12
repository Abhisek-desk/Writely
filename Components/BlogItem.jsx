import { assets } from "@/Assets/assets";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import DOMPurify from "isomorphic-dompurify";

const fallbackImages = {
  technology: [
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=85",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=85",
  ],
  startup: [
    "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=85",
    "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&q=85",
  ],
  lifestyle: [
    "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=800&q=85",
    "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=800&q=85",
  ],
  default: [
    "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=85",
    "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=800&q=85",
  ],
};

const authorFallback =
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80";

const getFallbackImage = (category, id, title) => {
  const categoryKey = category?.toLowerCase()?.trim();
  const images = fallbackImages[categoryKey] || fallbackImages.default;

  const seed = String(id || title || "writely");
  const index = [...seed].reduce(
    (total, character) => total + character.charCodeAt(0),
    0
  ) % images.length;

  return images[index];
};

const isPlaceholderImage = (src) => {
  if (!src) return true;

  const value = typeof src === "string" ? src.toLowerCase() : "";

  return (
    !value ||
    value.includes("blog_icon") ||
    value.includes("placeholder") ||
    value.includes("upload_area")
  );
};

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
  const originalImage =
    typeof image === "string"
      ? image.trim()
      : image?.src || "";

  const imageSrc = isPlaceholderImage(originalImage)
    ? getFallbackImage(category, id, title)
    : originalImage;

  const authorImage =
    typeof authorImg === "string"
      ? authorImg.trim()
      : authorImg?.src || "";

  const finalAuthorImage = isPlaceholderImage(authorImage)
    ? authorFallback
    : authorImage;

  const blogLink = `/blogs/${id}`;

  const safeDescription = DOMPurify.sanitize(description || "");

  return (
    <div className="max-w-[330px] sm:max-w-[300px] bg-white border border-black hover:shadow-[-7px_7px_0px_#000000] transition-all duration-300 cursor-pointer">
      <Link href={blogLink}>
        <Image
          src={imageSrc}
          alt={title || "Blog image"}
          width={400}
          height={400}
          priority={isPriority}
          unoptimized
          className="border-b border-black w-full h-[200px] object-cover"
        />
      </Link>

      <p className="ml-5 mt-5 px-2 py-1 inline-block bg-black text-sm text-white">
        {category || "General"}
      </p>

      <div className="p-5">
        <h5 className="mb-2 text-lg font-medium tracking-wide text-gray-900">
          {title}
        </h5>

        <div
          className="mb-3 text-sm tracking-tight text-gray-700 line-clamp-3"
          dangerouslySetInnerHTML={{
            __html: safeDescription,
          }}
        />

        <div className="flex items-center gap-2 mb-4">
          <Image
            src={finalAuthorImage}
            alt={author || "Author"}
            width={30}
            height={30}
            unoptimized
            className="rounded-full w-[30px] h-[30px] object-cover"
          />

          <div>
            <p className="text-sm font-medium">{author || "Writely Author"}</p>
            <p className="text-xs text-gray-500">
              {date && !Number.isNaN(new Date(date).getTime())
                ? new Date(date).toLocaleDateString()
                : ""}
            </p>
          </div>
        </div>

        <Link
          href={blogLink}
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