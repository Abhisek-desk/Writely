import Image from "next/image";
import Link from "next/link";
import React from "react";
import { assets } from "@/Assets/assets";

export const Footer = () => {
  return (
    <footer className="w-full bg-white border-t border-gray-200 mt-16">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-12">
        <div className="flex flex-col md:flex-row justify-between gap-10">
          {/* Brand */}
          <div className="max-w-sm">
            <Link href="/" aria-label="Writely Home">
              <Image
                src={assets.Logo}
                alt="Writely Logo"
                width={160}
                height={60}
                className="w-[140px] h-auto object-contain"
              />
            </Link>

            <p className="text-gray-600 text-sm leading-7 mt-4">
              Writely is a place for stories, ideas, knowledge, and
              inspiration. Discover fresh perspectives and explore
              content that matters.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-gray-900 font-semibold mb-4">
              Quick Links
            </h3>

            <ul className="flex flex-col gap-3 text-sm text-gray-600">
              <li>
                <Link href="/" className="hover:text-black transition">
                  Home
                </Link>
              </li>

              <li>
                <Link href="/#blog-list" className="hover:text-black transition">
                  Latest Blogs
                </Link>
              </li>

              <li>
                <Link href="/admin/login" className="hover:text-black transition">
                  Admin Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact / About */}
          <div>
            <h3 className="text-gray-900 font-semibold mb-4">
              About Writely
            </h3>

            <p className="text-sm text-gray-600 leading-7 max-w-xs">
              Read, learn, and share ideas with the Writely community.
              Thank you for being part of our journey.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-sm text-gray-500 text-center">
            © {new Date().getFullYear()} Writely. All rights reserved.
          </p>

          <Link
            href="/"
            className="text-sm text-gray-500 hover:text-black transition"
          >
            Made with care by Writely
          </Link>
        </div>
      </div>
    </footer>
  );
};