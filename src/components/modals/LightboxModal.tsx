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
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, closeLightbox, handleNext, handlePrev]);

  if (!lightboxOpen) return null;

  const currentPhoto = listingData.photos[lightboxIndex];

  return (
    <div
      onClick={closeLightbox}
      className="fixed inset-0 z-[60] bg-black/95 text-white flex flex-col justify-between p-4 md:p-8 animate-in fade-in duration-200 select-none"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between z-10">
        <button
          onClick={closeLightbox}
          className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          aria-label="Close photo viewer"
        >
          <X className="w-5 h-5 text-white" />
        </button>

        <span className="text-sm font-semibold tracking-wider text-white/90">
          {lightboxIndex + 1} / {totalPhotos}
        </span>

        <div className="w-9" />
      </div>

      {/* Center Image View & Navigation */}
      <div className="relative flex-1 flex items-center justify-between max-w-6xl mx-auto w-full my-4">
        <button
          onClick={handlePrev}
          className="p-3 rounded-full bg-white/10 border border-white/20 hover:bg-white/20 transition-transform active:scale-95 shrink-0 z-20"
          aria-label="Previous photo"
        >
          <ChevronLeft className="w-7 h-7 text-white" />
        </button>

        <div className="relative flex-1 h-[70vh] mx-4 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="relative w-full h-full"
            >
              <Image
                src={currentPhoto.src}
                alt={currentPhoto.alt}
                fill
                priority
                className="object-contain"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          onClick={handleNext}
          className="p-3 rounded-full bg-white/10 border border-white/20 hover:bg-white/20 transition-transform active:scale-95 shrink-0 z-20"
          aria-label="Next photo"
        >
          <ChevronRight className="w-7 h-7 text-white" />
        </button>
      </div>

      {/* Caption Footer */}
      <div className="text-center py-2 z-10">
        <p className="text-sm font-normal text-white/80 max-w-xl mx-auto">
          {currentPhoto.alt}
        </p>
      </div>
    </div>
  );
}
