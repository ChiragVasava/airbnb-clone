"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, Share2, Heart } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { listingData, roomCategories } from "@/lib/mockData";
import LightboxModal from "./LightboxModal";

export default function PhotoTourModal() {
  const { tourOpen, tourIndex, closePhotoTour, openLightbox, showToast, isSaved, toggleSaved, lightboxOpen } = useApp();

  const [activeCategory, setActiveCategory] = useState<string>(roomCategories[0]?.name || "");
  const modalRef = useRef<HTMLDivElement>(null);

  // Group photos by room category
  const groupedPhotos = useMemo(() => {
    const map: Record<string, typeof listingData.photos> = {};
    listingData.photos.forEach((p) => {
      if (!map[p.room]) map[p.room] = [];
      map[p.room].push(p);
    });
    return map;
  }, []);

  // Lock body scroll when modal is open, scroll modal to correct section
  useEffect(() => {
    if (tourOpen) {
      document.body.style.overflow = "hidden";
      const targetPhoto = listingData.photos[tourIndex] || listingData.photos[0];
      if (targetPhoto?.room) {
        // Wrap setState inside setTimeout to comply with React hook rules
        const roomName = targetPhoto.room;
        setTimeout(() => {
          setActiveCategory(roomName);
          const el = modalRef.current?.querySelector(`[data-section="${roomName}"]`);
          if (el && modalRef.current) {
            const offset = (el as HTMLElement).offsetTop - 80;
            modalRef.current.scrollTop = offset;
          }
        }, 20);
      }
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [tourOpen, tourIndex]);

  // Handle escape key — only close Photo Tour if Lightbox is NOT open
  useEffect(() => {
    if (!tourOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !lightboxOpen) closePhotoTour();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [tourOpen, closePhotoTour, lightboxOpen]);

  if (!tourOpen) return null;

  const scrollToCategory = (catName: string) => {
    setActiveCategory(catName);
    const el = modalRef.current?.querySelector(`[data-section="${catName}"]`);
    if (el && modalRef.current) {
      const offset = (el as HTMLElement).offsetTop - 80;
      modalRef.current.scrollTop = offset;
    }
  };

  return (
    /* The modal itself is the only scrollable container — ONE scrollbar only */
    <div
      ref={modalRef}
      className="fixed inset-0 z-50 bg-white overflow-y-auto overflow-x-hidden"
      style={{ scrollbarGutter: "stable" }}
    >
      {/* Sticky Header Bar (Back, "Photo tour", Share, Save) */}
      <div className="sticky top-0 z-50 bg-white border-b border-neutral-200 px-6 py-4 flex items-center justify-between">
        <button
          onClick={closePhotoTour}
          className="p-2 rounded-full hover:bg-neutral-100 transition-colors"
          aria-label="Back"
        >
          <ArrowLeft className="w-5 h-5 text-neutral-800" />
        </button>

        <span className="font-semibold text-neutral-900 text-sm">Photo tour</span>

        <div className="flex items-center gap-2">
          <button
            onClick={() => showToast("Link copied to clipboard!")}
            className="p-2 rounded-full hover:bg-neutral-100 transition-colors"
            aria-label="Share"
          >
            <Share2 className="w-4 h-4 text-neutral-800" />
          </button>
          <button
            onClick={toggleSaved}
            className="p-2 rounded-full hover:bg-neutral-100 transition-colors"
            aria-label="Save"
          >
            <Heart
              className={`w-4 h-4 ${isSaved ? "fill-rose-500 text-rose-500" : "text-neutral-800"}`}
            />
          </button>
        </div>
      </div>

      {/* NON-STICKY Category Thumbnail Row (scrolls with page, matching reference) */}
      <div className="bg-white border-b border-neutral-200 px-6 lg:px-20 py-5">
        <div className="flex items-start gap-3 flex-wrap max-w-[1280px] mx-auto">
          {roomCategories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => scrollToCategory(cat.name)}
              className={`flex flex-col items-start p-1 rounded-xl transition-all border-2 ${
                activeCategory === cat.name
                  ? "border-neutral-900"
                  : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <div className="relative w-20 h-14 rounded-lg overflow-hidden bg-neutral-100 mb-1">
                <Image src={cat.coverSrc} alt={cat.name} fill className="object-cover" />
              </div>
              <span className={`text-xs font-semibold leading-tight max-w-[80px] text-left ${activeCategory === cat.name ? "text-neutral-900 underline underline-offset-2" : "text-neutral-600"}`}>
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Photo Content Stream */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-20 pt-10 pb-32 flex flex-col gap-16">
        {roomCategories.map((cat) => {
          const photosInRoom = groupedPhotos[cat.name] || [];
          if (photosInRoom.length === 0) return null;

          return (
            <div
              key={cat.name}
              data-section={cat.name}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-b border-neutral-100 pb-14 last:border-0"
            >
              {/* Left: Room Title */}
              <div className="lg:col-span-4">
                <h3 className="text-2xl font-bold text-neutral-900">{cat.name}</h3>
                {cat.amenitiesText && (
                  <p className="text-sm text-neutral-500 mt-1 leading-relaxed">{cat.amenitiesText}</p>
                )}
              </div>

              {/* Right: Photos */}
              <div className="lg:col-span-8">
                {cat.name === "Living room 1" && photosInRoom.length >= 2 ? (
                  <div className="grid grid-cols-2 gap-3">
                    {/* First photo full-height left */}
                    <div
                      onClick={() => openLightbox(listingData.photos.findIndex(p => p.id === photosInRoom[0].id))}
                      className="relative rounded-2xl overflow-hidden bg-neutral-100 aspect-[3/4] cursor-pointer group row-span-2"
                    >
                      <Image src={photosInRoom[0].src} alt={photosInRoom[0].alt} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    {/* Remaining photos stacked right */}
                    <div className="flex flex-col gap-3">
                      {photosInRoom.slice(1).map((photo) => {
                        const gi = listingData.photos.findIndex(p => p.id === photo.id);
                        return (
                          <div
                            key={photo.id}
                            onClick={() => openLightbox(gi)}
                            className="relative rounded-2xl overflow-hidden bg-neutral-100 aspect-[4/3] cursor-pointer group"
                          >
                            <Image src={photo.src} alt={photo.alt} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    {photosInRoom.map((photo) => {
                      const gi = listingData.photos.findIndex(p => p.id === photo.id);
                      return (
                        <div
                          key={photo.id}
                          onClick={() => openLightbox(gi)}
                          className="relative rounded-2xl overflow-hidden bg-neutral-100 aspect-[4/3] cursor-pointer group"
                        >
                          <Image src={photo.src} alt={photo.alt} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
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
