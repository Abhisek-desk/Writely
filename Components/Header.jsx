"use client";

import { assets } from "@/Assets/assets";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { toast } from "react-toastify";

export const Header = () => {
  const [email, setEmail] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("/api/email", { email });

      if (response.data.success) {
        toast.success(response.data.msg);
        setEmail("");
      } else {
        toast.error(response.data.msg || "Error subscribing");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.msg || "Failed to subscribe. Please try again.",
      );
      console.error("Subscription error:", error);
    }
  };

  const handleGetStarted = () => {
    document.getElementById("blog-list")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <header className="px-5 py-5 md:px-12 lg:px-28">
      {/* Navigation */}
      <div className="flex justify-between items-center">
        <Link href="/" aria-label="Writely Home">
          <Image
            src={assets.Logo}
            width={180}
            height={60}
            alt="Writely Logo"
            priority
            className="w-[130px] sm:w-auto h-auto"
          />
        </Link>

        <div className="flex items-center gap-3 sm:gap-5">
          <Link
            href="/admin/login"
            className="font-medium text-sm sm:text-base hover:underline transition-all"
          >
            Admin Login
          </Link>

          <button
            onClick={handleGetStarted}
            className="flex items-center gap-2 font-medium py-2 px-3 sm:px-6 border border-black shadow-[-7px_7px_0px_#000000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-200"
          >
            Get Started
            <Image
              src={assets.arrow}
              alt=""
              width={20}
              height={20}
              className="w-5 h-auto"
            />
          </button>
        </div>
      </div>

      {/* Hero Introduction */}
      <section className="w-full flex flex-col items-center text-center pt-14 pb-4 sm:pt-20 sm:pb-8">
        <div className="inline-flex items-center justify-center gap-2 border border-gray-300 rounded-full px-5 py-2 mb-7">
          <span className="w-2.5 h-2.5 rounded-full bg-black"></span>
          <span className="text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-gray-600">
            A space for curious minds
          </span>
        </div>

        <h1 className="w-full max-w-6xl mx-auto text-center text-[42px] sm:text-[56px] lg:text-[72px] font-black tracking-[-0.045em] leading-[1.12] text-gray-900">
          Stories that spark ideas.
          <span className="block text-gray-500">
            Perspectives that move you.
          </span>
        </h1>

        <p className="w-full max-w-[850px] mx-auto mt-7 text-center text-base sm:text-xl leading-[1.7] text-gray-600">
          Explore thoughtful reads on technology, startups, creativity, and
          everyday life — written to inform, inspire, and keep you curious.
        </p>

        {/* Newsletter Subscription */}
        <form
          id="subscribe-form"
          onSubmit={onSubmitHandler}
          className="w-full max-w-[645px] mx-auto flex flex-col sm:flex-row mt-11 border border-black shadow-[-7px_7px_0px_#000000] bg-white"
        >
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            type="email"
            required
            placeholder="Enter your email address"
            aria-label="Email address"
            className="px-5 py-5 outline-none flex-1 min-w-0 text-base"
          />

          <button
            type="submit"
            className="border-t sm:border-t-0 sm:border-l border-black bg-black text-white py-4 px-9 font-semibold text-base hover:bg-white hover:text-black transition-all duration-200"
          >
            Subscribe
          </button>
        </form>

        <p className="w-full text-center mt-4 text-sm text-gray-400">
          Fresh ideas and inspiring stories, delivered to your inbox.
        </p>
      </section>

      {/* Hero Banner */}
      <div className="relative w-full h-[220px] sm:h-[320px] overflow-hidden mt-10">
        <Image
          src="https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1600&q=90"
          alt="Creative writing and blogging workspace"
          fill
          priority
          unoptimized
          className="object-cover"
          sizes="100vw"
        />

        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="text-center text-white px-5">
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight">
              Welcome to Writely
            </h2>

            <div className="w-16 h-[2px] bg-white mx-auto mt-4"></div>

            <p className="mt-4 text-sm sm:text-lg tracking-wide">
              Read. Discover. Create.
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};
