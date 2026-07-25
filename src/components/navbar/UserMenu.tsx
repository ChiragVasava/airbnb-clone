"use client";

import React, { useState, useRef, useEffect } from "react";
import { Menu, User, Globe, Heart, HelpCircle, Sparkles } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function UserMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { showToast } = useApp();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative flex items-center gap-2" ref={menuRef}>
      <button
        onClick={() => showToast("Become a host clicked")}
        className="hidden md:block px-4 py-2 text-sm font-medium rounded-full hover:bg-neutral-100 transition-colors"
      >
        Become a host
      </button>

      <button
        onClick={() => showToast("Language & Currency: English (IN) · ₹ INR")}
        aria-label="Choose language and currency"
        className="p-3 rounded-full hover:bg-neutral-100 transition-colors"
      >
        <Globe className="w-4 h-4 text-neutral-700" />
      </button>

      <button
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="User menu"
        className="flex items-center gap-3 p-1.5 pl-3 border border-neutral-300 rounded-full hover:shadow-md transition-shadow bg-white"
      >
        <Menu className="w-4 h-4 text-neutral-700" />
        <div className="w-7 h-7 rounded-full bg-neutral-600 flex items-center justify-center text-white">
          <User className="w-4 h-4" />
        </div>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-60 rounded-2xl bg-white border border-neutral-200 shadow-xl py-2 z-50 animate-in fade-in zoom-in-95">
          <button
            onClick={() => {
              setIsOpen(false);
              showToast("Sign up modal opened");
            }}
            className="w-full text-left px-4 py-2.5 text-sm font-semibold hover:bg-neutral-100 transition-colors flex items-center justify-between"
          >
            Sign up
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
          </button>
          <button
            onClick={() => {
              setIsOpen(false);
              showToast("Log in modal opened");
            }}
            className="w-full text-left px-4 py-2.5 text-sm hover:bg-neutral-100 transition-colors"
          >
            Log in
          </button>
          <hr className="my-2 border-neutral-100" />
          <button
            onClick={() => {
              setIsOpen(false);
              showToast("Favorites opened");
            }}
            className="w-full text-left px-4 py-2.5 text-sm hover:bg-neutral-100 transition-colors flex items-center gap-3 text-neutral-700"
          >
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
            Favorites
          </button>
          <button
            onClick={() => {
              setIsOpen(false);
              showToast("Redirecting to host page...");
            }}
            className="w-full text-left px-4 py-2.5 text-sm hover:bg-neutral-100 transition-colors flex items-center gap-3 text-neutral-700"
          >
            <Sparkles className="w-4 h-4 text-amber-500" />
            Become a host
          </button>
          <button
            onClick={() => {
              setIsOpen(false);
              showToast("Help Center");
            }}
            className="w-full text-left px-4 py-2.5 text-sm hover:bg-neutral-100 transition-colors flex items-center gap-3 text-neutral-700"
          >
            <HelpCircle className="w-4 h-4 text-neutral-500" />
            Help Center
          </button>
        </div>
      )}
    </div>
  );
}
