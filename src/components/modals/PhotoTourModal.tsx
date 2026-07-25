"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, Share2, Heart } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { listingData, roomCategories } from "@/lib/mockData";
import LightboxModal from "./LightboxModal";

export default function PhotoTourModal() {
  const { tourOpen, tourIndex, closePhotoTour, openLightbox, showToast, isSaved, toggleSaved } = useApp();

  const categories = useMemo(() => roomCategories.map((c) => c.name), []);
  const [activeCategory, setActiveCategory] = useState<string>(categories[0] || "");
  const containerRef = useRef<HTMLDivElement>(null);

  // Group photos by room category
  const groupedPhotos = useMemo(() => {
    const map: Record<string, typeof listingData.photos> = {};
    listingData.photos.forEach((p) => {
      if (!map[p.room]) map[p.room] = [];
      map[p.room].push(p);
    });
    return map;
  }, []);

  // When tour opens or tourIndex changes, scroll to the corresponding category
  useEffect(() => {
    if (tourOpen) {
      const targetPhoto = listingData.photos[tourIndex] || listingData.photos[0];
      if (targetPhoto && targetPhoto.room) {
        setTimeout(() => {
          setActiveCategory(targetPhoto.room);
          const element = document.querySelector(`[data-section="${targetPhoto.room}"]`);
          if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }, 20);
      }
    }
  }, [tourOpen, tourIndex]);

  // Handle escape key
  useEffect(() => {
    if (!tourOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePhotoTour();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [tourOpen, closePhotoTour]);

  // Scrollspy effect on window scroll
  useEffect(() => {
    if (!tourOpen) return;
    const handleScroll = () => {
      for (const cat of categories) {
        const el = document.querySelector(`[data-section="${cat}"]`);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 100) {
            setActiveCategory(cat);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [tourOpen, categories]);

  if (!tourOpen) return null;

  const scrollToCategory = (catName: string) => {
    setActiveCategory(catName);
    const element = document.querySelector(`[data-section="${catName}"]`);
    if (element) {
      const yOffset = -100;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 bg-white overflow-y-auto animate-in fade-in duration-200"
    >
      {/* Top Sticky Header */}
      <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-neutral-200 px-6 py-4 flex items-center justify-between">
        <button
          onClick={closePhotoTour}
          className="p-2.5 rounded-full hover:bg-neutral-100 transition-colors"
          aria-label="Back to listing"
        >
          <ArrowLeft className="w-5 h-5 text-neutral-800" />
        </button>

        <span className="font-semibold text-neutral-900 text-base">Photo tour</span>

        <div className="flex items-center gap-2">
          <button
            onClick={() => showToast("Link copied to clipboard!")}
            className="p-2.5 rounded-full hover:bg-neutral-100 transition-colors"
            aria-label="Share listing"
          >
            <Share2 className="w-5 h-5 text-neutral-800" />
          </button>
          <button
            onClick={toggleSaved}
            className="p-2.5 rounded-full hover:bg-neutral-100 transition-colors"
            aria-label="Save listing"
          >
            <Heart
              className={`w-5 h-5 ${
                isSaved ? "fill-rose-500 text-rose-500" : "text-neutral-800"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Main Container: Single Scrollbar Layout */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Vertical Sticky Sidebar */}
          <div className="hidden lg:block lg:col-span-3 sticky top-24 shrink-0">
            <p className="text-[11px] font-bold tracking-wider uppercase text-neutral-400 mb-4 pl-3">
              Rooms &amp; spaces
            </p>
            <nav className="flex flex-col gap-2">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => scrollToCategory(cat)}
                    className={`text-left pl-3 py-1.5 text-sm transition-all ${
                      isActive
                        ? "border-l-2 border-neutral-900 font-semibold text-neutral-900"
                        : "text-neutral-600 hover:text-neutral-900 border-l-2 border-transparent"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right Categorized Photo Stream */}
          <div className="lg:col-span-9 flex flex-col gap-16 pb-24">
            {categories.map((cat) => {
              const photosInRoom = groupedPhotos[cat] || [];
              if (photosInRoom.length === 0) return null;

              return (
                <div
                  key={cat}
                  data-section={cat}
                  className="flex flex-col gap-4 border-b border-neutral-200 pb-12 last:border-0 last:pb-0"
                >
                  <h3 className="text-2xl font-bold text-neutral-900">{cat}</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {photosInRoom.map((photo) => {
                      const globalIdx = listingData.photos.findIndex(
                        (p) => p.id === photo.id
                      );
                      return (
                        <div
                          key={photo.id}
                          onClick={() => openLightbox(globalIdx)}
                          className="relative rounded-2xl overflow-hidden bg-neutral-100 aspect-[4/3] cursor-pointer group shadow-sm hover:shadow-md transition-all duration-300"
                        >
                          <Image
                            src={photo.src}
                            alt={photo.alt}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <LightboxModal />
    </div>
  );
}
