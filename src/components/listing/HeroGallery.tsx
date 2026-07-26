"use client";

import React from "react";
import Image from "next/image";
import { useApp } from "@/context/AppContext";

export default function HeroGallery() {
  const { openPhotoTour } = useApp();

  return (
    <div className="my-4">
      {/* Grid: 1 large left (50%) + 2×2 right (50%) with 8px (gap-2) spacing */}
      <div className="hidden md:grid md:grid-cols-2 gap-2" style={{ height: "460px" }}>
        {/* ── Large Left Photo: Full height, rounded left corners ── */}
        <div
          onClick={() => openPhotoTour(0)}
          className="relative h-full overflow-hidden cursor-pointer rounded-l-2xl group"
        >
          <Image
            src="/assets/File02.jpeg"
            alt="Living room"
            fill
            priority
            sizes="50vw"
            className="object-cover group-hover:brightness-90 transition-all duration-300"
          />
        </div>

        {/* ── Right 2x2 Grid (4 images, gap-2) ── */}
        <div className="grid grid-cols-2 grid-rows-2 gap-2 h-full">
          {/* Top-Left: Living room seating */}
          <div
            onClick={() => openPhotoTour(1)}
            className="relative h-full overflow-hidden cursor-pointer group"
          >
            <Image
              src="/assets/File03.jpeg"
              alt="Living room seating"
              fill
              sizes="25vw"
              className="object-cover group-hover:brightness-90 transition-all duration-300"
            />
          </div>

          {/* Top-Right: Jacuzzi bathroom (rounded top-right corner) */}
          <div
            onClick={() => openPhotoTour(18)}
            className="relative h-full overflow-hidden cursor-pointer rounded-tr-2xl group"
          >
            <Image
              src="/assets/File06.jpeg"
              alt="Jacuzzi bathroom"
              fill
              sizes="25vw"
              className="object-cover group-hover:brightness-90 transition-all duration-300"
            />
          </div>

          {/* Bottom-Left: Bedroom */}
          <div
            onClick={() => openPhotoTour(12)}
            className="relative h-full overflow-hidden cursor-pointer group"
          >
            <Image
              src="/assets/File05.jpeg"
              alt="Bedroom"
              fill
              sizes="25vw"
              className="object-cover group-hover:brightness-90 transition-all duration-300"
            />
          </div>

          {/* Bottom-Right: Building exterior (rounded bottom-right corner + Show all photos button) */}
          <div
            onClick={() => openPhotoTour(0)}
            className="relative h-full overflow-hidden cursor-pointer rounded-br-2xl group"
          >
            <Image
              src="/assets/File31.jpeg"
              alt="Building exterior"
              fill
              sizes="25vw"
              className="object-cover group-hover:brightness-90 transition-all duration-300"
            />

            {/* Show all photos button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                openPhotoTour(0);
              }}
              className="absolute bottom-4 right-4 z-10 flex items-center gap-2 bg-white border border-neutral-300 shadow-sm px-3.5 py-2 rounded-lg text-xs font-semibold text-neutral-900 hover:bg-neutral-50 active:scale-95 transition-all"
              aria-label="Show all photos"
            >
              {/* Airbnb grid icon — 4 dots like ⊞ */}
              <svg
                viewBox="0 0 16 16"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                role="presentation"
                focusable="false"
                className="w-4 h-4"
              >
                <path d="M3 3h4v4H3V3zm6 0h4v4H9V3zM3 9h4v4H3V9zm6 0h4v4H9V9z" />
              </svg>
              <span>Show all photos</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile: single large photo */}
      <div className="md:hidden relative w-full rounded-2xl overflow-hidden" style={{ height: "300px" }}>
        <Image
          src="/assets/File02.jpeg"
          alt="Living room"
          fill
          priority
          className="object-cover"
        />
        <button
          onClick={() => openPhotoTour(0)}
          className="absolute bottom-4 right-4 z-10 flex items-center gap-2 bg-white border border-neutral-300 shadow-sm px-3.5 py-2 rounded-lg text-xs font-semibold text-neutral-900"
        >
          <svg viewBox="0 0 16 16" className="w-4 h-4">
            <path d="M3 3h4v4H3V3zm6 0h4v4H9V3zM3 9h4v4H3V9zm6 0h4v4H9V9z" />
          </svg>
          <span>Show all photos</span>
        </button>
      </div>
    </div>
  );
}
