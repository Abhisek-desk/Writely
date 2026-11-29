"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { assets } from "@/Assets/assets";
import Image from "next/image";
import { Footer } from "@/Components/Footer";
import Link from "next/link";
import axios from "axios";

function BlogDetails() {
  const { id } = useParams();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogData = async () => {
      try {
        setLoading(true);

        const response = await axios.get("/api/blog", {
          params: {
            id: id,
          },
        });

        setData(response.data);
      } catch (error) {
        console.error("Error fetching blog:", error);
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchBlogData();
    }
  }, [id]);

  if (loading) {
    return <div className="text-center mt-20">Loading blog...</div>;
  }

  if (!data) {
    return <div className="text-center mt-20">Blog not found.</div>;
  }

  const authorImage =
    typeof data.authorImg === "string" &&
    (data.authorImg.startsWith("/") ||
      data.authorImg.startsWith("http"))
      ? data.authorImg
      : assets.profile_icon;

  const blogImage =
    typeof data.image === "string" && data.image.trim() !== ""
      ? data.image
      : assets.blog_icon;

  return (
    <>
      <div className="bg-gray-200 px-5 py-5 md:px-12 lg:px-28 min-h-screen">
        {/* Navbar */}
        <div className="flex justify-between items-center">
          <Link href="/">
            <Image
              src={assets.logo}
              width={180}
              alt="Logo"
              className="w-[130px] sm:w-auto"
            />
          </Link>

          <button className="flex items-center gap-2 font-medium py-1 px-3 sm:py-3 sm:px-6 border border-black shadow-[-7px_7px_0px_#000000] hover:shadow-none transition-all">
            Get Started
            <Image src={assets.arrow} alt="Arrow" width={20} height={20} />
          </button>
        </div>

        {/* Blog Header */}
        <div className="text-center my-24">
          <p className="bg-black text-white inline-block py-1 px-4 rounded-sm mb-5">
            {data.category}
          </p>

          <h1 className="text-2xl sm:text-5xl font-semibold max-w-[700px] mx-auto">
            {data.title}
          </h1>

          {/* Author Details */}
          <div className="flex justify-center items-center gap-3 my-6">
            <Image
              src={authorImage}
              width={60}
              height={60}
              alt="Author"
              className="rounded-full"
            />

            <div className="text-left">
              <p className="font-medium">{data.author}</p>
              <p className="text-sm text-gray-500">Blog Author</p>
            </div>
          </div>
        </div>

        {/* Blog Main Image */}
        <div className="max-w-[900px] mx-auto">
          <Image
            src={blogImage}
            width={900}
            height={500}
            alt={data.title || "Blog image"}
            className="w-full h-auto border border-black"
          />
        </div>

        {/* Blog Content */}
        <div className="max-w-[800px] mx-auto my-16">
          <h1 className="my-8 text-[26px] font-semibold">Introduction:</h1>

          <div className="text-gray-800 leading-8 text-base">
            {data.description}
          </div>

          <h2 className="my-8 text-[24px] font-semibold">
            Step 1: Understanding the Basics
          </h2>

          <p className="text-gray-800 leading-8">
            Before getting started, it is important to understand the basic
            concepts and fundamentals. Learn the essential principles and
            familiarize yourself with the topic.
          </p>

          <h2 className="my-8 text-[24px] font-semibold">
            Step 2: Getting Started
          </h2>

          <p className="text-gray-800 leading-8">
            Start by preparing everything you need. Follow the basic
            instructions carefully and make sure you understand each step before
            moving forward.
          </p>

          <h2 className="my-8 text-[24px] font-semibold">
            Step 3: Practical Implementation
          </h2>

          <p className="text-gray-800 leading-8">
            Now put your knowledge into practice. Apply what you have learned,
            experiment with different approaches, and try to solve practical
            problems.
          </p>

          <h2 className="my-8 text-[24px] font-semibold">
            Step 4: Testing and Improvements
          </h2>

          <p className="text-gray-800 leading-8">
            Review your progress and test your work. Identify mistakes, make
            necessary improvements, and refine your understanding.
          </p>

          <h2 className="my-8 text-[24px] font-semibold">Conclusion:</h2>

          <p className="text-gray-800 leading-8">
            Learning something new takes time and practice. By following these
            steps consistently, you can improve your knowledge and achieve
            better results.
          </p>

          {/* Social Media Sharing */}
          <div className="my-24">
            <p className="text-black font-semibold my-4">
              Share this article on social media
            </p>

            <div className="flex items-center gap-4">
              <a href="#" aria-label="Share on Facebook">
                <Image
                  src={assets.facebook_icon}
                  width={40}
                  height={40}
                  alt="Facebook"
                  className="cursor-pointer hover:scale-110 transition-all"
                />
              </a>

              <a href="#" aria-label="Share on Twitter">
                <Image
                  src={assets.twitter_icon}
                  width={40}
                  height={40}
                  alt="Twitter"
                  className="cursor-pointer hover:scale-110 transition-all"
                />
              </a>

              <a href="#" aria-label="Share on Google Plus">
                <Image
                  src={assets.googleplus_icon}
                  width={40}
                  height={40}
                  alt="Google Plus"
                  className="cursor-pointer hover:scale-110 transition-all"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default function Page() {
  return (
    <Suspense
      fallback={<div className="text-center mt-20">Loading blog...</div>}
    >
      <BlogDetails />
    </Suspense>
  );
}