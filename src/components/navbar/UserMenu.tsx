"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { Globe, Menu, UserPlus, LogIn, Heart, Sparkles, HelpCircle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useApp } from "@/context/AppContext";

export default function UserMenu() {
  const { showToast } = useApp();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Framer Motion Animation Variants for the luxury dropdown
  const containerVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.9, 
      y: -8,
      originX: 1,
      originY: 0
    },
    show: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 380,
        damping: 26,
        mass: 0.8,
        staggerChildren: 0.04,
        delayChildren: 0.02,
      }
    },
    exit: {
      opacity: 0,
      scale: 0.92,
      y: -4,
      transition: {
        duration: 0.15,
        ease: "easeInOut" as const
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 8, y: 2 },
    show: { 
      opacity: 1, 
      x: 0, 
      y: 0,
      transition: { type: "spring" as const, stiffness: 350, damping: 24 }
    }
  };

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape" && dropdownOpen) {
      setDropdownOpen(false);
      triggerRef.current?.focus();
    }
  }, [dropdownOpen]);

  useEffect(() => {
    if (!dropdownOpen) return;
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [dropdownOpen, handleKeyDown]);

  const handleGlobeClick = useCallback(() => {
    showToast("Language: English (IN) · Currency: ₹ INR");
  }, [showToast]);

  const handleBecomeHost = useCallback(() => {
    window.open("https://www.airbnb.com/host/homes", "_blank", "noopener,noreferrer");
  }, []);

  return (
    <div className="relative flex items-center gap-2" ref={dropdownRef}>
      <button
        onClick={handleBecomeHost}
        className="hidden md:block text-xs md:text-sm font-semibold text-neutral-900 py-2.5 px-3.5 rounded-full hover:bg-neutral-100 transition-colors"
      >
        Become a host
      </button>

      <button
        onClick={handleGlobeClick}
        className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-800 transition-colors flex items-center justify-center"
        aria-label="Language & region"
      >
        <Globe className="w-4 h-4" />
      </button>

      {/* Circular Menu Button */}
      <button
        ref={triggerRef}
        onClick={() => setDropdownOpen((v) => !v)}
        className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-800 transition-colors flex items-center justify-center"
        aria-label="Main menu"
        aria-expanded={dropdownOpen}
      >
        <Menu className="w-4 h-4 stroke-[2.5]" />
      </button>

      {/* Animated Dropdown Menu */}
      <AnimatePresence>
        {dropdownOpen && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            exit="exit"
            className="absolute right-0 top-full mt-2 w-64 rounded-2xl border border-black/[0.06] bg-white/95 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.12),0_1px_3px_rgba(0,0,0,0.05)] py-2 z-50 origin-top-right overflow-hidden"
            role="menu"
            aria-label="User menu options"
          >
            <motion.div variants={itemVariants}>
              <button 
                className="group flex items-center justify-between w-full px-4 py-2.5 text-left text-sm font-semibold text-neutral-800 hover:bg-black/[0.03] transition-all duration-200" 
                role="menuitem" 
                onClick={() => {
                  setDropdownOpen(false);
                  showToast("Sign up clicked");
                }}
              >
                <span className="flex items-center gap-3 group-hover:translate-x-1.5 transition-transform duration-200 text-left">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-rose-500/10 text-rose-500 shrink-0">
                    <UserPlus className="w-4 h-4" />
                  </span>
                  Sign up
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mr-1 animate-pulse shrink-0" />
              </button>
            </motion.div>

            <motion.div variants={itemVariants}>
              <button 
                className="group flex items-center w-full px-4 py-2.5 text-left text-sm text-neutral-600 hover:bg-black/[0.03] transition-all duration-200" 
                role="menuitem" 
                onClick={() => {
                  setDropdownOpen(false);
                  showToast("Log in clicked");
                }}
              >
                <span className="flex items-center gap-3 group-hover:translate-x-1.5 transition-transform duration-200 text-left">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-neutral-100 text-neutral-500 shrink-0">
                    <LogIn className="w-4 h-4" />
                  </span>
                  Log in
                </span>
              </button>
            </motion.div>

            <div className="my-1 border-t border-black/[0.06]" role="separator" />

            <motion.div variants={itemVariants}>
              <button 
                className="group flex items-center w-full px-4 py-2.5 text-left text-sm text-neutral-600 hover:bg-black/[0.03] transition-all duration-200" 
                role="menuitem" 
                onClick={() => {
                  setDropdownOpen(false);
                  showToast("Saved Wishlist opened");
                }}
              >
                <span className="flex items-center gap-3 group-hover:translate-x-1.5 transition-transform duration-200 text-left">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-neutral-100 text-rose-500 shrink-0">
                    <Heart className="w-4 h-4 fill-rose-500" />
                  </span>
                  Favorites
                </span>
              </button>
            </motion.div>

            <motion.div variants={itemVariants}>
              <button 
                className="group flex items-center w-full px-4 py-2.5 text-left text-sm text-neutral-600 hover:bg-black/[0.03] transition-all duration-200" 
                role="menuitem" 
                onClick={() => {
                  setDropdownOpen(false);
                  handleBecomeHost();
                }}
              >
                <span className="flex items-center gap-3 group-hover:translate-x-1.5 transition-transform duration-200 text-left">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-neutral-100 text-amber-500 shrink-0">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                  </span>
                  Become a host
                </span>
              </button>
            </motion.div>

            <motion.div variants={itemVariants}>
              <button 
                className="group flex items-center w-full px-4 py-2.5 text-left text-sm text-neutral-600 hover:bg-black/[0.03] transition-all duration-200" 
                role="menuitem" 
                onClick={() => {
                  setDropdownOpen(false);
                  showToast("Help Centre clicked");
                }}
              >
                <span className="flex items-center gap-3 group-hover:translate-x-1.5 transition-transform duration-200 text-left">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-neutral-100 text-neutral-500 shrink-0">
                    <HelpCircle className="w-4 h-4" />
                  </span>
                  Help Center
                </span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
