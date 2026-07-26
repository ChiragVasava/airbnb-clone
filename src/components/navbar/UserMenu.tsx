"use client";

import React from "react";
import { Globe, Menu } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function UserMenu() {
  const { showToast } = useApp();

  return (
    <div className="relative flex items-center gap-2">
      <button
        onClick={() => showToast("Become a host clicked")}
        className="hidden md:block text-xs md:text-sm font-semibold text-neutral-900 py-2.5 px-3.5 rounded-full hover:bg-neutral-100 transition-colors"
      >
        Become a host
      </button>

      <button
        onClick={() => showToast("Language: English (IN) · Currency: ₹ INR")}
        className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-800 transition-colors flex items-center justify-center"
        aria-label="Language & region"
      >
        <Globe className="w-4 h-4" />
      </button>

      {/* Circular Menu Button */}
      <button
        onClick={() => showToast("Main menu clicked")}
        className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-800 transition-colors flex items-center justify-center"
        aria-label="Main menu"
      >
        <Menu className="w-4 h-4 stroke-[2.5]" />
      </button>
    </div>
  );
}
