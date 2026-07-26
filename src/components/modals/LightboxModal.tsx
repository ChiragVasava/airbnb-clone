"use client";

import React, { useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { listingData } from "@/lib/mockData";
import { motion, AnimatePresence } from "framer-motion";

export default function LightboxModal() {
  const { lightboxOpen, lightboxIndex, setLightboxIndex, closeLightbox } = useApp();

  const totalPhotos = listingData.photos.length;

  const handleNext = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      setLightboxIndex(lightboxIndex === totalPhotos - 1 ? 0 : lightboxIndex + 1);
    },
    [totalPhotos, lightboxIndex, setLightboxIndex]
  );

  const handlePrev = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      setLightboxIndex(lightboxIndex === 0 ? totalPhotos - 1 : lightboxIndex - 1);
    },
    [totalPhotos, lightboxIndex, setLightboxIndex]
  );

  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Stop propagation so the Photo Tour's Escape handler doesn't fire
      e.stopPropagation();
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    // Use capture phase to intercept before Photo Tour's listener
    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, [lightboxOpen, closeLightbox, handleNext, handlePrev]);

  if (!lightboxOpen) return null;

  const currentPhoto = listingData.photos[lightboxIndex];
  // Extract room name from photo alt text or room property
  const roomName = currentPhoto.room || "";

  return (
    /* Full-screen white overlay — matches reference exactly */
    <div
      className="fixed inset-0 z-[70] bg-white flex flex-col select-none"
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
    >
      {/* Top Bar: grid icon left, room name center, counter + close right */}
      <div className="flex items-center justify-between px-6 py-4 shrink-0">
        {/* Left: grid/thumbnails icon (matches reference top-left ⊞) */}
        <button
          onClick={closeLightbox}
          className="p-2 rounded-full hover:bg-neutral-100 transition-colors"
          aria-label="Close photo viewer"
        >
          <svg
            viewBox="0 0 16 16"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            focusable="false"
            className="w-5 h-5 text-neutral-900"
          >
            <path d="M3 3h4v4H3V3zm6 0h4v4H9V3zM3 9h4v4H3V9zm6 0h4v4H9V9z" />
          </svg>
        </button>

        {/* Center: Room name */}
        <span className="text-sm font-semibold text-neutral-900 tracking-normal">
          {roomName}
        </span>

        {/* Right: counter + close */}
        <div className="flex items-center gap-3">
          <span className="text-sm font-normal text-neutral-700">
            {lightboxIndex + 1} of {totalPhotos}
          </span>
          <button
            onClick={closeLightbox}
            className="p-2 rounded-full hover:bg-neutral-100 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5 text-neutral-900" />
          </button>
        </div>
      </div>

      {/* Main image area with absolute positioned arrows at far screen edges */}
      <div className="relative flex-1 flex items-center justify-center overflow-hidden">
        {/* Previous arrow — far left edge */}
        <button
          onClick={handlePrev}
          className="absolute left-4 z-10 p-2.5 rounded-full border border-neutral-300 bg-white hover:bg-neutral-50 shadow-sm transition-all active:scale-95"
          aria-label="Previous photo"
        >
          <ChevronLeft className="w-5 h-5 text-neutral-800" />
        </button>

        {/* Image */}
        <AnimatePresence mode="wait">
          <motion.div
            key={lightboxIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.12 }}
            className="relative w-full h-full max-w-4xl mx-auto px-16"
          >
            <div className="relative w-full h-full">
              <Image
                src={currentPhoto.src}
                alt={currentPhoto.alt}
                fill
                priority
                className="object-contain"
              />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Next arrow — far right edge */}
        <button
          onClick={handleNext}
          className="absolute right-4 z-10 p-2.5 rounded-full border border-neutral-300 bg-white hover:bg-neutral-50 shadow-sm transition-all active:scale-95"
          aria-label="Next photo"
        >
          <ChevronRight className="w-5 h-5 text-neutral-800" />
        </button>
      </div>
    </div>
  );
}
