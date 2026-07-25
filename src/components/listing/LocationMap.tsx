"use client";

import React from "react";
import Image from "next/image";
import { Search, Plus, Minus, ChevronRight } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function LocationMap() {
  const { showToast } = useApp();

  return (
    <div id="section-location" className="py-8 border-b border-neutral-200">
      <h3 className="text-xl font-semibold text-neutral-900 mb-1">
        Where you&apos;ll be
      </h3>
      <p className="text-sm text-neutral-600 mb-6">Candolim, Goa, India</p>

      {/* Styled Interactive Map Container (Matching Screenshot 023239 & 023300) */}
      <div className="relative w-full h-[420px] rounded-2xl overflow-hidden bg-[#e5e9e0] border border-neutral-300 shadow-sm flex items-center justify-center">
        {/* SVG Terrain Map Vector */}
        <svg
          className="absolute inset-0 w-full h-full object-cover"
          viewBox="0 0 800 420"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Water Area */}
          <path d="M0 0 H330 L180 420 H0 Z" fill="#b0d4ed" />
          {/* Land Area */}
          <path d="M330 0 H800 V420 H180 Z" fill="#e2edd9" />

          {/* Grid Lines */}
          <path
            d="M 0 70 H 800 M 0 140 H 800 M 0 210 H 800 M 0 280 H 800 M 0 350 H 800"
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeOpacity="0.7"
          />
          <path
            d="M 100 0 V 420 M 200 0 V 420 M 300 0 V 420 M 400 0 V 420 M 500 0 V 420 M 600 0 V 420 M 700 0 V 420"
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeOpacity="0.7"
          />

          {/* Green Circles */}
          <circle cx="280" cy="240" r="45" fill="#c3ddb2" opacity="0.8" />
          <circle cx="510" cy="330" r="55" fill="#c3ddb2" opacity="0.8" />
        </svg>

        {/* Top Left Search Button */}
        <button
          onClick={() => showToast("Map search opened")}
          className="absolute top-4 left-4 z-10 p-3 rounded-full bg-white border border-neutral-300 shadow-md hover:bg-neutral-100 transition-colors"
        >
          <Search className="w-4 h-4 text-neutral-800" />
        </button>

        {/* Top Right Zoom Controls */}
        <div className="absolute top-4 right-4 z-10 flex flex-col rounded-xl bg-white border border-neutral-300 shadow-md overflow-hidden divide-y divide-neutral-200">
          <button
            onClick={() => showToast("Zoomed in")}
            className="p-2.5 hover:bg-neutral-100 transition-colors"
          >
            <Plus className="w-4 h-4 text-neutral-700" />
          </button>
          <button
            onClick={() => showToast("Zoomed out")}
            className="p-2.5 hover:bg-neutral-100 transition-colors"
          >
            <Minus className="w-4 h-4 text-neutral-700" />
          </button>
        </div>

        {/* Center Marker House Circle Pin */}
        <div className="relative z-10 w-12 h-12 rounded-full bg-neutral-900 text-white flex items-center justify-center shadow-xl ring-4 ring-white">
          <div className="relative w-6 h-6">
            <Image
              src="/assets/imgi_1_searchbar-house-CaZZeLim.png"
              alt="House icon"
              fill
              className="object-contain invert"
            />
          </div>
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
        <button
          onClick={() => showToast("Neighbourhood details opened")}
          className="mt-3 text-sm font-semibold underline underline-offset-4 text-neutral-900 flex items-center gap-1 hover:text-black"
        >
          <span>Show more</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
