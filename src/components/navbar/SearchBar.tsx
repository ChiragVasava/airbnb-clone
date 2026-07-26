"use client";

import React from "react";
import Image from "next/image";
import { Search } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function SearchBar() {
  const { showToast } = useApp();

  return (
    <div
      onClick={() => showToast("Search filters opened")}
      className="border border-neutral-300 rounded-full py-2 px-4 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer flex items-center gap-3 bg-white"
    >
      {/* House Icon Image */}
      <div className="relative w-7 h-7 shrink-0">
        <Image
          src="/assets/imgi_1_searchbar-house-CaZZeLim.png"
          alt="House icon"
          fill
          className="object-contain"
        />
      </div>

      <div className="text-sm font-semibold text-neutral-900 px-1">
        Anywhere
      </div>

      <div className="hidden sm:block h-6 w-[1px] bg-neutral-200" />

      <div className="hidden sm:block text-sm font-semibold text-neutral-900 px-1">
        Anytime
      </div>

      <div className="hidden sm:block h-6 w-[1px] bg-neutral-200" />

      <div className="text-sm text-neutral-500 font-normal px-1">
        Add guests
      </div>

      <div className="p-2 bg-[#FF385C] rounded-full text-white shrink-0 ml-1">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" className="w-3.5 h-3.5">
          <circle cx="14" cy="14" r="9" />
          <path d="M21 21l7 7" />
        </svg>
      </div>
    </div>
  );
}
