import Image from "next/image";
import Link from "next/link";
import React from "react";
import { assets } from "@/Assets/assets";

export const Sidebar = () => {
  return (
    <div className="flex flex-col bg-slate-100 min-h-screen w-16 sm:w-20 lg:w-64 border-r border-gray-300 transition-all">

      {/* Logo */}
      <div className="h-[60px] py-4 border-b border-gray-300 flex justify-center">
        <Link href="/" aria-label="Writely Home">
          <Image
            src={assets.Logo}
            alt="Writely Logo"
            width={120}
            height={40}
            priority
            className="w-10 sm:w-12 lg:w-28 h-auto"
          />
        </Link>
      </div>

      {/* Sidebar Menu */}
      <div className="flex flex-col gap-4 py-8 px-2 sm:px-3 lg:px-5">

        <Link
          href="/admin/addProduct"
          title="Add Product"
          className="flex items-center justify-center lg:justify-start gap-3 font-medium py-3 px-2 lg:px-4 border border-black shadow-[-4px_4px_0px_#000000] hover:bg-black hover:text-white transition-all"
        >
          <Image src={assets.add_icon} alt="" width={28} height={28} />
          <p className="hidden lg:block">Add Product</p>
        </Link>

        <Link
          href="/admin/blogList"
          title="Blog List"
          className="flex items-center justify-center lg:justify-start gap-3 font-medium py-3 px-2 lg:px-4 border border-black shadow-[-4px_4px_0px_#000000] hover:bg-black hover:text-white transition-all"
        >
          <Image src={assets.blog_icon} alt="" width={28} height={28} />
          <p className="hidden lg:block">Blog List</p>
        </Link>

        <Link
          href="/admin/subscriptions"
          title="Subscriptions"
          className="flex items-center justify-center lg:justify-start gap-3 font-medium py-3 px-2 lg:px-4 border border-black shadow-[-4px_4px_0px_#000000] hover:bg-black hover:text-white transition-all"
        >
          <Image src={assets.email_icon} alt="" width={28} height={28} />
          <p className="hidden lg:block">Subscriptions</p>
        </Link>

      </div>
    </div>
  );
};