"use client";

import React from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import { listingData } from "@/lib/mockData";

export default function GuestFavoriteBanner() {
  return (
    <div className="my-6 p-6 rounded-2xl border border-neutral-200 bg-neutral-50/50 flex flex-col md:flex-row items-center justify-between gap-6">
      {/* Laurel Wreath Badge */}
      <div className="flex items-center gap-4">
        <div className="flex items-center">
          <Image
            src="/assets/laurel-left.png"
            alt="Guest Favorite Laurel Left"
            width={38}
            height={50}
            className="object-contain"
          />
          <div className="text-center px-1">
            <span className="text-xl font-bold text-neutral-900 block leading-tight">
              Guest
            </span>
            <span className="text-xl font-bold text-neutral-900 block leading-tight">
              favorite
            </span>
          </div>
          <Image
            src="/assets/laurel-right.png"
            alt="Guest Favorite Laurel Right"
            width={38}
            height={50}
            className="object-contain"
          />
        </div>

        <div className="hidden sm:block">
          <p className="text-sm font-semibold text-neutral-900 max-w-[280px]">
            {listingData.guestFavoriteRank}
          </p>
        </div>
      </div>

      {/* Ratings & Metrics Stats */}
      <div className="flex items-center divide-x divide-neutral-300 text-center">
        <div className="px-4">
          <span className="text-xl font-extrabold text-neutral-900 block">
            {listingData.rating}
          </span>
          <div className="flex items-center justify-center gap-0.5 mt-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="w-3 h-3 fill-neutral-900 text-neutral-900"
              />
            ))}
          </div>
        </div>

        <div className="px-4">
          <span className="text-xl font-extrabold text-neutral-900 block">
            {listingData.reviewsCount}
          </span>
          <span className="text-xs font-semibold underline text-neutral-800 block mt-0.5">
            Reviews
          </span>
        </div>
      </div>
    </div>
  );
}
