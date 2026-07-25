"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Star, Heart, ChevronLeft, ChevronRight } from "lucide-react";
import { nearbyStays } from "@/lib/mockData";
import { useApp } from "@/context/AppContext";

export default function NearbyStays() {
  const [page, setPage] = useState(1);
  const { showToast } = useApp();

  return (
    <div className="py-8">
      {/* Header & Pagination Controls */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-neutral-900">
          More stays nearby
        </h3>

        <div className="flex items-center gap-4 text-sm font-semibold text-neutral-800">
          <span>{page} / 2</span>
          <div className="flex items-center gap-2">
            <button
              disabled={page === 1}
              onClick={() => setPage(1)}
              className="p-2 rounded-full border border-neutral-300 hover:bg-neutral-100 disabled:opacity-30 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              disabled={page === 2}
              onClick={() => setPage(2)}
              className="p-2 rounded-full border border-neutral-300 hover:bg-neutral-100 disabled:opacity-30 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Grid of Nearby Listing Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {nearbyStays.map((stay) => (
          <div
            key={stay.id}
            onClick={() => showToast(`Opened ${stay.title}`)}
            className="flex flex-col gap-2 cursor-pointer group"
          >
            <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-neutral-100">
              <Image
                src={stay.images[0]}
                alt={stay.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  showToast("Saved to favorites");
                }}
                className="absolute top-3 right-3 p-1.5 text-white/90 hover:text-white transition-colors"
              >
                <Heart className="w-5 h-5 fill-black/30 stroke-white stroke-[2]" />
              </button>
            </div>

            <div>
              <div className="flex items-center justify-between text-sm font-semibold text-neutral-900">
                <h4 className="truncate max-w-[160px]">{stay.title}</h4>
                <div className="flex items-center gap-1 shrink-0">
                  <Star className="w-3.5 h-3.5 fill-neutral-900 text-neutral-900" />
                  <span>{stay.rating}</span>
                </div>
              </div>
              <p className="text-sm font-bold text-neutral-900 mt-0.5">
                {stay.price} <span className="font-normal text-xs text-neutral-600">night</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
