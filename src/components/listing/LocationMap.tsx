"use client";

import React from "react";
import { House, Plus, Minus, ChevronRight } from "lucide-react";

export default function LocationMap() {
  return (
    <div className="py-8 border-b border-neutral-200">
      <h3 className="text-xl font-semibold text-neutral-900 mb-1">
        Where you&apos;ll be
      </h3>
      <p className="text-sm text-neutral-600 mb-6">Candolim, Goa, India</p>

      {/* Styled Interactive Map Mock Container */}
      <div className="relative w-full h-[420px] rounded-2xl overflow-hidden bg-[#e5e9e0] border border-neutral-300 shadow-sm flex items-center justify-center">
        {/* SVG Styled Map Terrain Representation */}
        <svg
          className="absolute inset-0 w-full h-full object-cover"
          viewBox="0 0 800 420"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Water Zone */}
          <path
            d="M0 0 H350 C320 120 280 250 220 420 H0 Z"
            fill="#a5c9eb"
          />
          {/* Land Green Zone */}
          <path
            d="M350 0 H800 V420 H220 C280 250 320 120 350 0 Z"
            fill="#d2e3c8"
          />
          {/* Main Road Lines */}
          <path
            d="M200 420 Q400 200 800 150"
            stroke="#ffffff"
            strokeWidth="12"
          />
          <path
            d="M450 0 Q500 220 600 420"
            stroke="#ffffff"
            strokeWidth="10"
          />
          {/* Approximate Area Circle */}
          <circle
            cx="480"
            cy="210"
            r="90"
            fill="#ff385c"
            fillOpacity="0.18"
            stroke="#ff385c"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
        </svg>

        {/* Center Marker House Icon */}
        <div className="relative z-10 w-12 h-12 rounded-full bg-neutral-900 text-white flex items-center justify-center shadow-xl ring-4 ring-white">
          <House className="w-6 h-6 fill-white text-neutral-900" />
        </div>

        {/* Zoom Control Buttons */}
        <div className="absolute top-4 right-4 z-10 flex flex-col rounded-xl bg-white border border-neutral-300 shadow-md overflow-hidden divide-y divide-neutral-200">
          <button className="p-2.5 hover:bg-neutral-100 transition-colors">
            <Plus className="w-4 h-4 text-neutral-700" />
          </button>
          <button className="p-2.5 hover:bg-neutral-100 transition-colors">
            <Minus className="w-4 h-4 text-neutral-700" />
          </button>
        </div>
      </div>

      <p className="text-xs text-neutral-500 mt-3 mb-6">
        Exact location will be provided after booking.
      </p>

      {/* Neighbourhood Highlights */}
      <div>
        <h4 className="text-base font-semibold text-neutral-900 mb-2">
          Neighbourhood highlights
        </h4>
        <p className="text-sm text-neutral-600 max-w-2xl leading-relaxed">
          Located in the heart of Candolim, Amor de Goa offers a peaceful stay with easy access to beaches, cafés, and popular attractions.
        </p>
        <button className="mt-3 text-sm font-semibold underline underline-offset-4 text-neutral-900 flex items-center gap-1 hover:text-black">
          <span>Show more</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
