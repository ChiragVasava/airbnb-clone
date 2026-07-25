"use client";

import React from "react";
import Logo from "./Logo";
import UserMenu from "./UserMenu";
import { Search } from "lucide-react";
import Image from "next/image";
import { useApp } from "@/context/AppContext";

export default function Header() {
  const { showToast } = useApp();

  const handleSearchClick = () => {
    showToast("Search is not available on this listing page.");
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-neutral-200">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        {/* Logo */}
        <Logo />

        {/* Compact Search Bar */}
        <div
          onClick={handleSearchClick}
          className="flex items-center border border-neutral-300 rounded-full py-2 px-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer text-sm font-medium text-neutral-800"
        >
          <button className="flex items-center gap-2 pr-3 hover:text-neutral-900">
            <Image
              src="/assets/searchbar-house.png"
              alt="House"
              width={18}
              height={18}
              className="object-contain"
            />
            <span>Anywhere</span>
          </button>
          <span className="h-4 w-[1px] bg-neutral-300" />
          <button className="px-3 hover:text-neutral-900">Anytime</button>
          <span className="h-4 w-[1px] bg-neutral-300" />
          <button className="pl-3 pr-2 text-neutral-500 hover:text-neutral-900">
            Add guests
          </button>
          <div className="w-8 h-8 rounded-full bg-rose-500 flex items-center justify-center text-white ml-2">
            <Search className="w-3.5 h-3.5 stroke-[3]" />
          </div>
        </div>

        {/* User Navigation Menu */}
        <UserMenu />
      </div>
    </header>
  );
}
