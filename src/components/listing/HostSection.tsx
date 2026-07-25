"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Flame, Fan, LogIn, ChevronRight, Star } from "lucide-react";
import { listingData } from "@/lib/mockData";
import { useApp } from "@/context/AppContext";

export default function HostSection() {
  const [showFullDesc, setShowFullDesc] = useState(true);
  const { showToast } = useApp();

  return (
    <div className="py-6 border-b border-neutral-200 flex flex-col gap-6">
      {/* Title & Subtitle */}
      <div>
        <h2 className="text-2xl font-bold text-neutral-900">
          Entire serviced apartment in Candolim, India
        </h2>
        <p className="text-sm font-medium text-neutral-600 mt-1">
          {listingData.specs.guests} guests · {listingData.specs.bedrooms} bedroom · {listingData.specs.beds} bed · {listingData.specs.baths} bathroom
        </p>
      </div>

      {/* Guest Favorite Banner Badge Card (Matching Screenshot 022919) */}
      <div className="p-5 border border-neutral-300 rounded-2xl bg-white shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left Laurel Wreath & Label */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <div className="relative w-6 h-8">
              <Image
                src="/assets/imgi_10_laurel-left-tTZ2KVHg.png"
                alt="Laurel left"
                fill
                className="object-contain"
              />
            </div>
            <span className="text-lg font-bold text-neutral-900 leading-tight">
              Guest<br />favourite
            </span>
            <div className="relative w-6 h-8">
              <Image
                src="/assets/imgi_11_laurel-right-DyXflTCi.png"
                alt="Laurel right"
                fill
                className="object-contain"
              />
            </div>
          </div>

          <p className="text-sm text-neutral-600 max-w-[240px] font-medium leading-snug hidden sm:block">
            One of the most loved homes on Airbnb, according to guests
          </p>
        </div>

        {/* Right Ratings Stats */}
        <div className="flex items-center gap-6 sm:border-l sm:border-neutral-200 sm:pl-6">
          <div className="text-center">
            <span className="text-lg font-bold text-neutral-900 block">4.95</span>
            <div className="flex items-center gap-0.5 justify-center">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-neutral-900 text-neutral-900" />
              ))}
            </div>
          </div>

          <div className="h-8 w-[1px] bg-neutral-200" />

          <div className="text-center">
            <span className="text-lg font-bold text-neutral-900 block">19</span>
            <span className="text-xs text-neutral-500 font-semibold underline">Reviews</span>
          </div>
        </div>
      </div>

      {/* Host Row */}
      <div className="flex items-center gap-4 py-2 border-b border-neutral-200 pb-6">
        <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 border border-neutral-200">
          <Image
            src={listingData.host.avatar}
            alt={listingData.host.name}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <h3 className="text-base font-bold text-neutral-900">
            Hosted by {listingData.host.name}
          </h3>
          <p className="text-xs text-neutral-500 font-medium">
            {listingData.host.yearsHosting} years hosting
          </p>
        </div>
      </div>

      {/* Highlights List */}
      <div className="flex flex-col gap-6 py-2 border-b border-neutral-200 pb-6">
        <div className="flex items-start gap-4">
          <Flame className="w-6 h-6 text-neutral-800 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-base font-bold text-neutral-900">Outdoor entertainment</h4>
            <p className="text-sm text-neutral-600">The pool and alfresco dining are great for summer trips.</p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <Fan className="w-6 h-6 text-neutral-800 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-base font-bold text-neutral-900">Designed for staying cool</h4>
            <p className="text-sm text-neutral-600">Beat the heat with the A/C and ceiling fan.</p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <LogIn className="w-6 h-6 text-neutral-800 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-base font-bold text-neutral-900">Self check-in</h4>
            <p className="text-sm text-neutral-600">You can check in with the building staff.</p>
          </div>
        </div>
      </div>

      {/* Translation Banner & Description */}
      <div className="flex flex-col gap-4 py-2 border-b border-neutral-200 pb-6">
        <div className="p-4 bg-neutral-100/70 rounded-xl text-sm text-neutral-800">
          Some info has been automatically translated.{" "}
          <button
            onClick={() => showToast("Showing original text")}
            className="font-bold underline text-neutral-900 hover:text-black"
          >
            Show original
          </button>
        </div>

        <p className="text-sm text-neutral-700 leading-relaxed font-normal">
          🌴 Plan Your Relaxing Holiday at Amor De Goa by Mirashya Homes! ✨ Stay in this cozy 1BHK in the heart of Candolim, featuring a private jacuzzi 🛁 for the perfect unwind. Enjoy high-speed WiFi 💻, Smart TV 📺, pet-friendly comfort 🐾, and stylish interiors. Just minutes from Candolim Beach 🏖️, popular cafés, restaurants, and nightlife 🍹, it’s ideal for couples seeking romance, relaxation, and a touch of luxury in North Goa. 💖🌴
        </p>

        <button
          onClick={() => setShowFullDesc((prev) => !prev)}
          className="text-sm font-bold underline text-neutral-900 flex items-center gap-1 w-fit hover:text-black"
        >
          <span>{showFullDesc ? "Show less" : "Show more"}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
