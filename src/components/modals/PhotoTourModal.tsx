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
        }, 30);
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

  if (!tourOpen) return null;

  const scrollToCategory = (catName: string) => {
    setActiveCategory(catName);
    const element = document.querySelector(`[data-section="${catName}"]`);
    if (element) {
      const yOffset = -140;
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

      {/* Top Horizontal Category Thumbnail Cards Row */}
      <div className="bg-white border-b border-neutral-200 px-6 py-4 overflow-x-auto no-scrollbar flex items-center gap-4 sticky top-[73px] z-40">
        {roomCategories.map((cat) => (
          <button
            key={cat.name}
            onClick={() => scrollToCategory(cat.name)}
            className={`flex flex-col items-center shrink-0 p-1.5 rounded-xl border-2 transition-all ${
              activeCategory === cat.name
                ? "border-neutral-900 shadow-sm"
                : "border-transparent opacity-75 hover:opacity-100"
            }`}
          >
            <div className="relative w-20 h-16 rounded-lg overflow-hidden bg-neutral-100 mb-1.5">
              <Image
                src={cat.coverSrc}
                alt={cat.name}
                fill
                className="object-cover"
              />
            </div>
            <span className="text-xs font-semibold text-neutral-800 whitespace-nowrap">
              {cat.name}
            </span>
          </button>
        ))}
      </div>

      {/* Main Single Scrollbar Photo List */}
      <div className="max-w-[1280px] mx-auto p-6 md:p-10 flex flex-col gap-16 pb-24">
        {roomCategories.map((cat) => {
          const photosInRoom = groupedPhotos[cat.name] || [];
          if (photosInRoom.length === 0) return null;

          return (
            <div
              key={cat.name}
              data-section={cat.name}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 border-b border-neutral-200 pb-12 last:border-0"
            >
              {/* Left Column: Room Name & Amenities */}
              <div className="md:col-span-4 flex flex-col gap-2">
                <h3 className="text-2xl font-bold text-neutral-900">{cat.name}</h3>
                {cat.amenitiesText && (
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {cat.amenitiesText}
                  </p>
                )}
              </div>

              {/* Right Column: Photos Grid */}
              <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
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

      <LightboxModal />
    </div>
  );
}
