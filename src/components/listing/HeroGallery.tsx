"use client";

import React from "react";
import Image from "next/image";
import { Grid } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { listingData } from "@/lib/mockData";

export default function HeroGallery() {
  const { openPhotoTour } = useApp();
  const heroPhotos = listingData.photos.slice(0, 5);

  return (
    <div className="relative rounded-2xl overflow-hidden my-4 group cursor-pointer">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2 aspect-[4/3] md:aspect-[2/1] max-h-[460px]">
        {/* Large Main Photo (Living room 1) */}
        <div
          onClick={() => openPhotoTour(0)}
          className="md:col-span-2 relative h-full overflow-hidden bg-neutral-200"
        >
          <Image
            src={heroPhotos[0].src}
            alt={heroPhotos[0].alt}
            fill
            priority
            className="object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* 4 Stacked Right Photos */}
        <div className="hidden md:grid md:col-span-2 grid-cols-2 gap-2 h-full">
          {heroPhotos.slice(1, 5).map((photo, index) => {
            const photoIndex = index + 1;
            return (
              <div
                key={photo.id}
                onClick={() => openPhotoTour(photoIndex)}
                className="relative h-full overflow-hidden bg-neutral-200"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            );
          })}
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
