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
      const yOffset = -220;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 bg-white overflow-y-auto animate-in fade-in duration-200"
    >
      {/* Top Sticky Header Bar */}
      <div className="sticky top-0 z-50 bg-white border-b border-neutral-200 px-6 py-4 flex items-center justify-between">
        <button
          onClick={closePhotoTour}
          className="p-2 rounded-full hover:bg-neutral-100 transition-colors"
          aria-label="Back to listing"
        >
          <ArrowLeft className="w-5 h-5 text-neutral-800" />
        </button>

        <span className="font-semibold text-neutral-900 text-sm">Photo tour</span>

        <div className="flex items-center gap-3">
          <button
            onClick={() => showToast("Link copied to clipboard!")}
            className="p-2 rounded-full hover:bg-neutral-100 transition-colors"
            aria-label="Share listing"
          >
            <Share2 className="w-4 h-4 text-neutral-800" />
          </button>
          <button
            onClick={toggleSaved}
            className="p-2 rounded-full hover:bg-neutral-100 transition-colors"
            aria-label="Save listing"
          >
            <Heart
              className={`w-4 h-4 ${
                isSaved ? "fill-rose-500 text-rose-500" : "text-neutral-800"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Top Thumbnail Category Cards Container (Matching Screenshot 2) */}
      <div className="bg-white border-b border-neutral-200 px-6 lg:px-16 py-6 sticky top-[57px] z-40">
        <div className="flex items-center gap-4 flex-wrap max-w-[1280px] mx-auto">
          {roomCategories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => scrollToCategory(cat.name)}
              className={`flex flex-col items-start p-1.5 rounded-2xl transition-all border ${
                activeCategory === cat.name
                  ? "border-neutral-900 shadow-sm"
                  : "border-transparent opacity-80 hover:opacity-100"
              }`}
            >
              <div className="relative w-24 h-16 rounded-xl overflow-hidden bg-neutral-100 mb-1.5">
                <Image
                  src={cat.coverSrc}
                  alt={cat.name}
                  fill
                  className="object-cover"
                />
              </div>
              <span className="text-xs font-semibold text-neutral-800">
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Categorized Photo Stream (Matching Screenshot 2 Layout) */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-16 py-10 flex flex-col gap-20 pb-32">
        {roomCategories.map((cat) => {
          const photosInRoom = groupedPhotos[cat.name] || [];
          if (photosInRoom.length === 0) return null;

          return (
            <div
              key={cat.name}
              data-section={cat.name}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-b border-neutral-200 pb-16 last:border-0"
            >
              {/* Left Column: Room Title & Amenities */}
              <div className="lg:col-span-4 flex flex-col gap-2">
                <h3 className="text-3xl font-bold text-neutral-900">{cat.name}</h3>
                {cat.amenitiesText && (
                  <p className="text-sm text-neutral-600 leading-relaxed font-normal">
                    {cat.amenitiesText}
                  </p>
                )}
              </div>

              {/* Right Column: Room Photos Stream */}
              <div className="lg:col-span-8">
                {cat.name === "Living room 1" && photosInRoom.length >= 3 ? (
                  /* Special 3-Photo Layout for Living room 1 (Matching Screenshot 2) */
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div
                      onClick={() => openLightbox(0)}
                      className="relative rounded-2xl overflow-hidden bg-neutral-100 aspect-[4/3] cursor-pointer group shadow-sm"
                    >
                      <Image
                        src={photosInRoom[0].src}
                        alt={photosInRoom[0].alt}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="flex flex-col gap-4">
                      {photosInRoom.slice(1, 3).map((photo, idx) => (
                        <div
                          key={photo.id}
                          onClick={() => openLightbox(idx + 1)}
                          className="relative rounded-2xl overflow-hidden bg-neutral-100 aspect-[16/10] cursor-pointer group shadow-sm"
                        >
                          <Image
                            src={photo.src}
                            alt={photo.alt}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  /* Standard 2-Column Photo Grid */
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {photosInRoom.map((photo) => {
                      const globalIdx = listingData.photos.findIndex(
                        (p) => p.id === photo.id
                      );
                      return (
                        <div
                          key={photo.id}
                          onClick={() => openLightbox(globalIdx)}
                          className="relative rounded-2xl overflow-hidden bg-neutral-100 aspect-[4/3] cursor-pointer group shadow-sm"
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
                )}
              </div>
            </div>
          );
        })}
      </div>

      <LightboxModal />
    </div>
  );
}
