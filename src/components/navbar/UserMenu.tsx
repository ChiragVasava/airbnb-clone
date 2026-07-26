"use client";

import React, { useState } from "react";
import { Globe, Menu } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function UserMenu() {
  const [isOpen, setIsOpen] = useState(false);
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
        onClick={() => showToast("Language selector clicked")}
        className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-800 transition-colors flex items-center justify-center"
        aria-label="Language & region"
      >
        <Globe className="w-4 h-4" />
      </button>

      {/* Circular Menu Button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-800 transition-colors flex items-center justify-center"
        aria-label="Main menu"
      >
        <Menu className="w-4 h-4 stroke-[2.5]" />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 top-14 w-60 bg-white rounded-2xl shadow-xl border border-neutral-200 py-2 z-50 text-sm font-semibold text-neutral-800 animate-in fade-in duration-150">
          <button
            onClick={() => {
              setIsOpen(false);
              showToast("Sign up clicked");
            }}
            className="w-full text-left px-4 py-3 hover:bg-neutral-100 transition-colors font-bold"
          >
            Sign up
          </button>
          <button
            onClick={() => {
              setIsOpen(false);
              showToast("Log in clicked");
            }}
            className="w-full text-left px-4 py-3 hover:bg-neutral-100 transition-colors"
          >
            Log in
          </button>
          <div className="h-[1px] bg-neutral-200 my-1" />
          <button
            onClick={() => {
              setIsOpen(false);
              showToast("Gift cards clicked");
            }}
            className="w-full text-left px-4 py-3 hover:bg-neutral-100 transition-colors font-normal"
          >
            Gift cards
          </button>
          <button
            onClick={() => {
              setIsOpen(false);
              showToast("Airbnb your home clicked");
            }}
            className="w-full text-left px-4 py-3 hover:bg-neutral-100 transition-colors font-normal"
          >
            Airbnb your home
          </button>
          <button
            onClick={() => {
              setIsOpen(false);
              showToast("Help Centre clicked");
            }}
            className="w-full text-left px-4 py-3 hover:bg-neutral-100 transition-colors font-normal"
          >
            Help Centre
          </button>
        </div>
      )}
    </div>
  );
}
