import { assets } from "@/Assets/assets";
import Image from "next/image";
import React from "react";
import Link from "next/link";

const fallbackImages = {
  technology:
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=85",
  startup:
    "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=85",
  lifestyle:
    "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=800&q=85",
  default:
    "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=85",
};

const authorFallback =
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80";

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
  const categoryKey = category?.toLowerCase();

  const imageSrc =
    typeof image === "string" && image.trim() !== ""
      ? image
      : image?.src ||
        fallbackImages[categoryKey] ||
        fallbackImages.default;

  const authorImage =
    !authorImg ||
    authorImg === "/author_img.png" ||
    authorImg === "author_img.png"
      ? authorFallback
      : authorImg;

  return (
    <div className="max-w-[330px] sm:max-w-[300px] bg-white border border-black hover:shadow-[-7px_7px_0px_#000000] transition-all duration-300 cursor-pointer">
      <Link href={`/blogs/${id}`}>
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
            unoptimized
            className="rounded-full w-[30px] h-[30px] object-cover"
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