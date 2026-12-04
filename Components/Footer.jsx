import { assets } from "@/Assets/assets";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export const Footer = () => {
  return (
    <footer className="flex justify-around flex-col gap-3 sm:gap-0 sm:flex-row bg-black py-6 px-5 items-center mt-16">
      <Link href="/" aria-label="Writely Home">
        <Image
          src={assets.logo_light}
          alt="Writely Logo"
          width={120}
          height={50}
          className="w-[120px] h-auto"
        />
      </Link>

      <p className="text-sm text-white text-center">
        All rights reserved. Copyright © Writely
      </p>

      <div className="flex items-center gap-2">
        <a href="#" aria-label="Facebook">
          <Image
            src={assets.facebook_icon}
            alt="Facebook"
            width={35}
            height={35}
          />
        </a>

        <a href="#" aria-label="Twitter">
          <Image
            src={assets.twitter_icon}
            alt="Twitter"
            width={35}
            height={35}
          />
        </a>

        <a href="#" aria-label="Google Plus">
          <Image
            src={assets.googleplus_icon}
            alt="Google Plus"
            width={35}
            height={35}
          />
        </a>
      </div>
    </footer>
  );
};