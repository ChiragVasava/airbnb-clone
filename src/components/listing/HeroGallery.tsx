"use client";

import React from "react";
import Image from "next/image";
import { useApp } from "@/context/AppContext";

export default function HeroGallery() {
  const { openPhotoTour } = useApp();

  return (
    <div className="my-4 overflow-hidden rounded-2xl">
      {/* Grid: 1 large left + 2×2 right, exactly matching the reference screenshot */}
      <div className="hidden md:grid md:grid-cols-[55%_1fr_1fr] md:grid-rows-2 gap-0.5 bg-neutral-300" style={{ height: "480px" }}>
        {/* ── Large Left Photo: Full height, 2 rows ── */}
        <div
          onClick={() => openPhotoTour(0)}
          className="row-span-2 relative overflow-hidden cursor-pointer"
        >
          <Image
            src="/assets/File02.jpeg"
            alt="Living room"
            fill
            priority
            sizes="55vw"
            className="object-cover hover:brightness-90 transition-all duration-300"
          />
        </div>

        {/* ── Top Middle: Living room angle 2 ── */}
        <div
          onClick={() => openPhotoTour(1)}
          className="relative overflow-hidden cursor-pointer"
        >
          <Image
            src="/assets/File03.jpeg"
            alt="Living room seating"
            fill
            sizes="22vw"
            className="object-cover hover:brightness-90 transition-all duration-300"
          />
        </div>

        {/* ── Top Right: Jacuzzi bathroom ── */}
        <div
          onClick={() => openPhotoTour(18)}
          className="relative overflow-hidden cursor-pointer"
        >
          <Image
            src="/assets/File06.jpeg"
            alt="Jacuzzi bathroom"
            fill
            sizes="22vw"
            className="object-cover hover:brightness-90 transition-all duration-300"
          />
        </div>

        {/* ── Bottom Middle: Bedroom ── */}
        <div
          onClick={() => openPhotoTour(12)}
          className="relative overflow-hidden cursor-pointer"
        >
          <Image
            src="/assets/File05.jpeg"
            alt="Bedroom"
            fill
            sizes="22vw"
            className="object-cover hover:brightness-90 transition-all duration-300"
          />
        </div>

        {/* ── Bottom Right: Building exterior + Show all photos ── */}
        <div
          onClick={() => openPhotoTour(0)}
          className="relative overflow-hidden cursor-pointer"
        >
          <Image
            src="/assets/File31.jpeg"
            alt="Building exterior"
            fill
            sizes="22vw"
            className="object-cover hover:brightness-90 transition-all duration-300"
          />

          {/* Show all photos — inside the bottom-right photo, matching reference exactly */}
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

      {/* Mobile: single large photo */}
      <div className="md:hidden relative w-full" style={{ height: "300px" }}>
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
