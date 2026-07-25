"use client";

import React, { useEffect, useState } from "react";
import Logo from "./Logo";
import SearchBar from "./SearchBar";
import UserMenu from "./UserMenu";
import { Star } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function Header() {
  const [showScrollNav, setShowScrollNav] = useState(false);
  const [activeTab, setActiveTab] = useState<"photos" | "amenities" | "reviews" | "location">("photos");
  const { showToast } = useApp();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 550) {
        setShowScrollNav(true);
      } else {
        setShowScrollNav(false);
      }

      // Update active section scrollspy
      const amenitiesEl = document.getElementById("section-amenities");
      const reviewsEl = document.getElementById("section-reviews");
      const locationEl = document.getElementById("section-location");

      const scrollY = window.scrollY + 120;

      if (locationEl && scrollY >= locationEl.offsetTop) {
        setActiveTab("location");
      } else if (reviewsEl && scrollY >= reviewsEl.offsetTop) {
        setActiveTab("reviews");
      } else if (amenitiesEl && scrollY >= amenitiesEl.offsetTop) {
        setActiveTab("amenities");
      } else {
        setActiveTab("photos");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string, tab: typeof activeTab) => {
    setActiveTab(tab);
    if (id === "section-photos") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -90;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-neutral-200 transition-all">
      {/* Normal Main Header — px-20 = 80px matches CSS inspection, h-[89px] matches 88.8px */}
      {!showScrollNav ? (
        <div className="w-full px-20 h-[89px] flex items-center justify-between gap-4">
          <Logo />
          <SearchBar />
          <UserMenu />
        </div>
      ) : (
        /* Secondary Sticky Navbar on Scroll (Matching Navbar - 2.png) */
        <div className="w-full px-20 h-[89px] flex items-center justify-between animate-in fade-in duration-200">
          {/* Left Navigation Tabs */}
          <nav className="flex items-center gap-8 text-sm font-semibold text-neutral-800">
            <button
              onClick={() => scrollToSection("section-photos", "photos")}
              className={`py-6 border-b-2 transition-colors ${
                activeTab === "photos"
                  ? "border-neutral-900 text-neutral-900"
                  : "border-transparent text-neutral-600 hover:text-neutral-900"
              }`}
            >
              Photos
            </button>
            <button
              onClick={() => scrollToSection("section-amenities", "amenities")}
              className={`py-6 border-b-2 transition-colors ${
                activeTab === "amenities"
                  ? "border-neutral-900 text-neutral-900"
                  : "border-transparent text-neutral-600 hover:text-neutral-900"
              }`}
            >
              Amenities
            </button>
            <button
              onClick={() => scrollToSection("section-reviews", "reviews")}
              className={`py-6 border-b-2 transition-colors ${
                activeTab === "reviews"
                  ? "border-neutral-900 text-neutral-900"
                  : "border-transparent text-neutral-600 hover:text-neutral-900"
              }`}
            >
              Reviews
            </button>
            <button
              onClick={() => scrollToSection("section-location", "location")}
              className={`py-6 border-b-2 transition-colors ${
                activeTab === "location"
                  ? "border-neutral-900 text-neutral-900"
                  : "border-transparent text-neutral-600 hover:text-neutral-900"
              }`}
            >
              Location
            </button>
          </nav>

          {/* Right Price & Reserve Button */}
          <div className="flex items-center gap-6">
            <div className="text-right">
              <div className="text-sm font-bold text-neutral-900">
                ₹28,499 <span className="font-normal text-xs text-neutral-600">for 5 nights</span>
              </div>
              <div className="flex items-center justify-end gap-1 text-xs text-neutral-700 font-medium">
                <Star className="w-3 h-3 fill-neutral-900 text-neutral-900" />
                <span>4.95 · 19 reviews</span>
              </div>
            </div>

            <button
              onClick={() => showToast("Reservation initiated!")}
              className="bg-[#E51E54] hover:bg-[#D70466] text-white px-6 py-3 rounded-xl font-semibold text-sm transition-all shadow-sm hover:shadow"
            >
              Reserve
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
