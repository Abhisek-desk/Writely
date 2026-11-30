"use client";

import { usePathname } from "next/navigation";
import { Sidebar } from "@/Components/AdminComponents/Sidebar";
import Image from "next/image";
import { assets } from "@/Assets/assets";

export default function Layout({ children }) {
  const pathname = usePathname();

  const isAuthPage =
    pathname === "/admin/login" ||
    pathname === "/admin/register";

  if (isAuthPage) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen bg-white">
      <Sidebar />

      <div className="flex flex-col flex-1 min-w-0">
        <div className="flex items-center justify-between w-full py-3 px-4 sm:px-8 lg:px-12 h-[60px] border-b border-gray-300">
          <h3 className="font-medium text-lg">Admin Panel</h3>

          <Image
            src={assets.profile_icon}
            alt="Admin Profile"
            width={40}
            height={40}
            className="rounded-full"
          />
        </div>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}