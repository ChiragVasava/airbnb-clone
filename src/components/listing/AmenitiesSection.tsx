"use client";

import React from "react";
import {
  Utensils,
  Wifi,
  Laptop,
  Car,
  Waves,
  Bath,
  Dog,
  Video,
  ShieldOff,
  BellOff,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function AmenitiesSection() {
  const { showToast } = useApp();

  return (
    <div id="section-amenities" className="py-8 border-b border-neutral-200">
      <h3 className="text-xl font-semibold text-neutral-900 mb-6">
        What this place offers
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-12 max-w-2xl mb-8">
        <div className="flex items-center gap-4 text-neutral-800 text-base font-normal">
          <Utensils className="w-6 h-6 text-neutral-700 shrink-0" />
          <span>Kitchen</span>
        </div>

        <div className="flex items-center gap-4 text-neutral-800 text-base font-normal">
          <Wifi className="w-6 h-6 text-neutral-700 shrink-0" />
          <span>Wifi</span>
        </div>

        <div className="flex items-center gap-4 text-neutral-800 text-base font-normal">
          <Laptop className="w-6 h-6 text-neutral-700 shrink-0" />
          <span>Dedicated workspace</span>
        </div>

        <div className="flex items-center gap-4 text-neutral-800 text-base font-normal">
          <Car className="w-6 h-6 text-neutral-700 shrink-0" />
          <span>Free parking on premises</span>
        </div>

        <div className="flex items-center gap-4 text-neutral-800 text-base font-normal">
          <Waves className="w-6 h-6 text-neutral-700 shrink-0" />
          <span>Pool</span>
        </div>

        <div className="flex items-center gap-4 text-neutral-800 text-base font-normal">
          <Bath className="w-6 h-6 text-neutral-700 shrink-0" />
          <span>Hot tub</span>
        </div>

        <div className="flex items-center gap-4 text-neutral-800 text-base font-normal">
          <Dog className="w-6 h-6 text-neutral-700 shrink-0" />
          <span>Pets allowed</span>
        </div>

        <div className="flex items-center gap-4 text-neutral-800 text-base font-normal">
          <Video className="w-6 h-6 text-neutral-700 shrink-0" />
          <span>Exterior security cameras on property</span>
        </div>

        {/* Unavailable Items (Struck through) */}
        <div className="flex items-center gap-4 text-neutral-400 text-base line-through">
          <ShieldOff className="w-6 h-6 text-neutral-400 shrink-0" />
          <span>Carbon monoxide alarm</span>
        </div>

        <div className="flex items-center gap-4 text-neutral-400 text-base line-through">
          <BellOff className="w-6 h-6 text-neutral-400 shrink-0" />
          <span>Smoke alarm</span>
        </div>
      </div>

      <button
        onClick={() => showToast("Showing all 50 amenities")}
        className="px-6 py-3 border border-neutral-900 rounded-xl text-sm font-semibold text-neutral-900 hover:bg-neutral-100 transition-colors"
      >
        Show all 50 amenities
      </button>
    </div>
  );
}
