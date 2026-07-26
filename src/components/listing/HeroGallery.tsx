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
              src="/assets/File04.jpeg"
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
              src="/assets/File06.jpeg"
              alt="Building exterior"
              fill
              sizes="25vw"
              className="object-cover group-hover:brightness-90 transition-all duration-300"
            />

            {/* Show all photos button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                openPhotoTour(0);
              }}
              className="absolute bottom-4 right-4 z-10 flex items-center gap-2 bg-white border border-neutral-900 shadow-sm px-3.5 py-2 rounded-xl text-xs font-semibold text-neutral-900 hover:bg-neutral-100 active:scale-95 transition-all cursor-pointer"
              aria-label="Show all photos"
            >
              {/* Airbnb exact 9-dot grid SVG icon */}
              <span className="w-3.5 h-3.5 shrink-0 block">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                  role="presentation"
                  focusable="false"
                  style={{ display: "block", height: "100%", width: "100%", fill: "currentColor" }}
                >
                  <path
                    fillRule="evenodd"
                    d="M3 11.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm-10-5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm-10-5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z"
                  />
                </svg>
              </span>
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
          type="button"
          onClick={() => openPhotoTour(0)}
          className="absolute bottom-4 right-4 z-10 flex items-center gap-2 bg-white border border-neutral-900 shadow-sm px-3.5 py-2 rounded-xl text-xs font-semibold text-neutral-900 hover:bg-neutral-100 transition-all cursor-pointer"
        >
          <span className="w-3.5 h-3.5 shrink-0 block">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 16 16"
              aria-hidden="true"
              role="presentation"
              focusable="false"
              style={{ display: "block", height: "100%", width: "100%", fill: "currentColor" }}
            >
              <path
                fillRule="evenodd"
                d="M3 11.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm-10-5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm-10-5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z"
              />
            </svg>
          </span>
          <span>Show all photos</span>
        </button>
      </div>
    </div>
  );
}
