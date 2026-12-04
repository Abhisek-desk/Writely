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
        error.response?.data?.msg || "Failed to subscribe. Please try again."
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
            className="flex items-center gap-2 font-medium py-2 px-3 sm:px-6 border border-solid border-black shadow-[-7px_7px_0px_#000000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-200"
          >
            Get Started
            <Image
              src={assets.arrow}
              alt="Arrow"
              width={20}
              height={20}
              className="w-5 h-auto"
            />
          </button>
        </div>
      </div>

      <div className="text-center my-8">
        <h1 className="text-3xl sm:text-5xl font-medium">
          Stories That Inspire. Ideas That Matter.
        </h1>

        <p className="mt-5 max-w-[740px] mx-auto text-xs sm:text-base leading-relaxed text-gray-600">
          Explore ideas, discover new perspectives, and stay inspired with
          stories about technology, startups, and lifestyle.
        </p>

        <form
          id="subscribe-form"
          onSubmit={onSubmitHandler}
          className="flex justify-between max-w-[500px] mx-auto mt-8 border border-black shadow-[-7px_7px_0px_#000000]"
        >
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            type="email"
            required
            placeholder="Enter your email"
            className="pl-4 outline-none flex-1 min-w-0"
          />

          <button
            type="submit"
            className="border-l border-black bg-black text-white py-2 px-4 hover:bg-white hover:text-black transition-all duration-200 active:bg-gray-600 active:text-white"
          >
            Subscribe
          </button>
        </form>
      </div>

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

        <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
          <div className="text-center text-white px-5">
            <h2 className="text-2xl sm:text-4xl font-semibold">
              Welcome to Writely
            </h2>
            <p className="mt-3 text-sm sm:text-lg">
              Read. Discover. Create.
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};