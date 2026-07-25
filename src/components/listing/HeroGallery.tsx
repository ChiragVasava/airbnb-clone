"use client";

import React from "react";
import Image from "next/image";
import { Grid } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function HeroGallery() {
  const { openPhotoTour } = useApp();

  return (
    <div className="relative rounded-2xl overflow-hidden my-4 group cursor-pointer">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2 aspect-[4/3] md:aspect-[2/1] max-h-[460px]">
        {/* Large Main Photo (Living room 1 - File02.jpeg) */}
        <div
          onClick={() => openPhotoTour(0)}
          className="md:col-span-2 relative h-full overflow-hidden bg-neutral-200"
        >
          <Image
            src="/assets/File02.jpeg"
            alt="Living room 1 - Main photo"
            fill
            priority
            className="object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* 4 Stacked Right Photos */}
        <div className="hidden md:grid md:col-span-2 grid-cols-2 gap-2 h-full">
          {/* Top Middle (Living room 1 - File03.jpeg) */}
          <div
            onClick={() => openPhotoTour(1)}
            className="relative h-full overflow-hidden bg-neutral-200"
          >
            <Image
              src="/assets/File03.jpeg"
              alt="Living room 1 - Seating"
              fill
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>

          {/* Top Right (Full bathroom - File06.jpeg) */}
          <div
            onClick={() => openPhotoTour(18)}
            className="relative h-full overflow-hidden bg-neutral-200"
          >
            <Image
              src="/assets/File06.jpeg"
              alt="Full bathroom - Jacuzzi tub"
              fill
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>

          {/* Bottom Middle (Bedroom - File05.jpeg) */}
          <div
            onClick={() => openPhotoTour(12)}
            className="relative h-full overflow-hidden bg-neutral-200"
          >
            <Image
              src="/assets/File05.jpeg"
              alt="Bedroom - Double bed"
              fill
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>

          {/* Bottom Right (Exterior - File31.jpeg) */}
          <div
            onClick={() => openPhotoTour(24)}
            className="relative h-full overflow-hidden bg-neutral-200"
          >
            <Image
              src="/assets/File31.jpeg"
              alt="Exterior - Complex facade"
              fill
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>
      </div>

      {/* Show All Photos Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          openPhotoTour(0);
        }}
        className="absolute bottom-5 right-5 flex items-center gap-2 bg-white/90 backdrop-blur-md px-4 py-2 rounded-lg text-sm font-semibold text-neutral-900 border border-neutral-300 shadow-md hover:bg-white transition-colors"
      >
        <Grid className="w-4 h-4" />
        <span>Show all photos</span>
      </button>
    </div>
  );
}
