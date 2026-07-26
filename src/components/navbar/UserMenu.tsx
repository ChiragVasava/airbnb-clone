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
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" aria-hidden="true" role="presentation" focusable="false" className="w-4 h-4 fill-neutral-800">
          <path d="M8 .25a7.77 7.77 0 0 1 7.75 7.78 7.75 7.75 0 0 1-7.52 7.72h-.25A7.75 7.75 0 0 1 .25 8.24v-.25A7.75 7.75 0 0 1 8 .25zm1.95 8.5h-3.9c.15 2.9 1.17 5.34 1.88 5.5H8c.68 0 1.72-2.37 1.93-5.23zm4.26 0h-2.76c-.09 1.96-.53 3.78-1.18 5.08A6.26 6.26 0 0 0 14.17 9zm-9.67 0H1.8a6.26 6.26 0 0 0 3.94 5.08 12.59 12.59 0 0 1-1.16-4.7l-.03-.38zm1.2-6.58-.12.05a6.26 6.26 0 0 0-3.83 5.03h2.75c.09-1.83.48-3.54 1.06-4.81zm2.25-.42c-.7 0-1.78 2.51-1.94 5.5h3.9c-.15-2.9-1.18-5.34-1.89-5.5h-.07zm2.28.43.03.05a12.95 12.95 0 0 1 1.15 5.02h2.75a6.28 6.28 0 0 0-3.93-5.07z" />
        </svg>
      </button>

      {/* Circular Menu Button */}
      <button
        onClick={() => showToast("Main menu clicked")}
        className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-800 transition-colors flex items-center justify-center"
        aria-label="Main menu"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="w-4 h-4 text-neutral-800" stroke="currentColor" fill="none" strokeWidth="3px">
          <path d="M2 16h28M2 24h28M2 8h28" />
        </svg>
      </button>
    </div>
  );
}
