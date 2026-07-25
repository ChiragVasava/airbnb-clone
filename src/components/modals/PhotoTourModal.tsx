"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, Share2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { listingData } from "@/lib/mockData";
import LightboxModal from "./LightboxModal";

export default function PhotoTourModal() {
  const { tourOpen, closePhotoTour, openLightbox, showToast } = useApp();

  // Group photos by room category
  const categories = useMemo(
    () => Array.from(new Set(listingData.photos.map((p) => p.room))),
    []
  );

  const [activeCategory, setActiveCategory] = useState<string>(
    categories[0] || ""
  );
  const scrollRef = useRef<HTMLDivElement>(null);

  const groupedPhotos = useMemo(() => {
    const map: Record<string, typeof listingData.photos> = {};
    listingData.photos.forEach((p) => {
      if (!map[p.room]) map[p.room] = [];
      map[p.room].push(p);
    });
    return map;
  }, []);

  useEffect(() => {
    if (!tourOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePhotoTour();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [tourOpen, closePhotoTour]);

  if (!tourOpen) return null;

  const scrollToCategory = (cat: string) => {
    setActiveCategory(cat);
    const container = scrollRef.current;
    if (!container) return;
    const section = container.querySelector(`[data-section="${cat}"]`);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col overflow-hidden animate-in fade-in duration-200">
      {/* Sticky Header */}
      <div className="sticky top-0 z-50 bg-white border-b border-neutral-200 px-6 py-4 flex items-center justify-between">
        <button
          onClick={closePhotoTour}
          className="p-2 rounded-full hover:bg-neutral-100 transition-colors"
          aria-label="Back to listing"
        >
          <ArrowLeft className="w-5 h-5 text-neutral-800" />
        </button>

        <span className="font-semibold text-neutral-900 text-sm">Photo Tour</span>

        <button
          onClick={() => showToast("Link copied to clipboard!")}
          className="p-2 rounded-full hover:bg-neutral-100 transition-colors"
          aria-label="Share listing"
        >
          <Share2 className="w-5 h-5 text-neutral-800" />
        </button>
      </div>

      {/* Main Tour Content */}
      <div className="flex-1 flex max-w-[1280px] w-full mx-auto overflow-hidden">
        {/* Left Category Sidebar (Desktop) */}
        <div className="hidden md:block w-64 p-6 border-r border-neutral-200 shrink-0 overflow-y-auto">
          <p className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-4">
            Rooms & spaces
          </p>
          <div className="flex flex-col gap-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => scrollToCategory(cat)}
                className={`text-left px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? "bg-neutral-100 text-neutral-900 font-semibold"
                    : "text-neutral-600 hover:bg-neutral-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Right Scrollable Photo Stream */}
        <div
          ref={scrollRef}
          className="flex-1 p-6 md:p-10 overflow-y-auto flex flex-col gap-12"
        >
          {categories.map((cat) => (
            <div key={cat} data-section={cat} className="flex flex-col gap-4">
              <h3 className="text-2xl font-bold text-neutral-900">{cat}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {groupedPhotos[cat]?.map((photo) => {
                  const globalIdx = listingData.photos.findIndex(
                    (p) => p.id === photo.id
                  );
                  return (
                    <div
                      key={photo.id}
                      onClick={() => openLightbox(globalIdx)}
                      className="relative rounded-xl overflow-hidden bg-neutral-100 aspect-[4/3] cursor-pointer group"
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
          ))}
        </div>
      </div>

      <LightboxModal />
    </div>
  );
}
