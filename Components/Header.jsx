import { assets } from "@/Assets/assets";
import Image from "next/image";
import React from "react";

export const Header = () => {
  return (
    <div className="py-5 px-5 md:px-12 lg:px-28">
      {/* Navbar */}
      <div className="flex justify-between items-center">
        <Image
          src={assets.logo}
          width={180}
          alt="Logo"
          className="w-[130px] sm:w-auto"
        />

        <button className="flex items-center gap-2 font-medium py-2 px-3 sm:px-6 border border-solid border-black shadow-[-7px_7px_0px_#000000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-200">
          Get Started
          <Image src={assets.arrow} alt="Arrow" width={20} height={20} />
        </button>
      </div>

      {/* Header Content */}
      <div className="text-center my-8">
        <h1 className="text-3xl sm:text-5xl font-medium">Latest Blogs</h1>

        <p className="mt-5 max-w-[740px] mx-auto text-xs sm:text-base leading-relaxed text-gray-600">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit unde
          saepe illo eum cupiditate quos quam, provident commodi distinctio
          consequuntur, quo, aliquam quia suscipit et neque voluptates
          voluptatibus debitis culpa.
        </p>
        <form
          action=""
          className="flex justify-between max-w-[500px] mx-auto mt-8 border border-black shadow-[-7px_7px_0px_#000000]"
        >
          <input
            type="email"
            placeholder="Enter your email"
            className="pl-4 outline-none"
          />
          <button
            type="submit"
            className="border-l border-black bg-black text-white py-2 px-4 hover:bg-white hover:text-black transition-all duration-200 active:bg-grey-600 active:text-white"
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>
  );
};
