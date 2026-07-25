"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ShieldCheck, DoorOpen, MapPin, Sparkles, ChevronRight } from "lucide-react";
import { listingData } from "@/lib/mockData";

export default function HostSection() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="py-6 border-b border-neutral-200">
      {/* Host Profile Info */}
      <div className="flex items-center justify-between pb-6 border-b border-neutral-200">
        <div>
          <h2 className="text-xl font-semibold text-neutral-900">
            Entire serviced apartment hosted by {listingData.host.name}
          </h2>
          <p className="text-sm text-neutral-600 mt-1">
            {listingData.specs.guests} guests · {listingData.specs.bedrooms} bedroom ·{" "}
            {listingData.specs.beds} bed · {listingData.specs.baths} bath
          </p>
        </div>

        <div className="relative">
          <Image
            src={listingData.host.avatar}
            alt={listingData.host.name}
            width={56}
            height={56}
            className="rounded-full object-cover border border-neutral-200"
          />
          {listingData.host.isSuperhost && (
            <div className="absolute -bottom-1 -right-1 bg-rose-500 text-white p-1 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5" />
            </div>
          )}
        </div>
      </div>

      {/* Property Highlights */}
      <div className="py-6 border-b border-neutral-200 flex flex-col gap-5">
        <div className="flex items-start gap-4">
          <DoorOpen className="w-6 h-6 text-neutral-800 mt-1 shrink-0" />
          <div>
            <h3 className="text-base font-semibold text-neutral-900">
              Self check-in
            </h3>
            <p className="text-sm text-neutral-500">
              Check yourself in with the smart lock & building staff.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <Sparkles className="w-6 h-6 text-neutral-800 mt-1 shrink-0" />
          <div>
            <h3 className="text-base font-semibold text-neutral-900">
              {listingData.host.name} is a Superhost
            </h3>
            <p className="text-sm text-neutral-500">
              Superhosts are experienced, highly rated hosts committed to providing great stays.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <MapPin className="w-6 h-6 text-neutral-800 mt-1 shrink-0" />
          <div>
            <h3 className="text-base font-semibold text-neutral-900">
              Great location
            </h3>
            <p className="text-sm text-neutral-500">
              95% of recent guests gave the location a 5-star rating.
            </p>
          </div>
        </div>
      </div>

      {/* AirCover Guarantee Banner */}
      <div className="py-6 border-b border-neutral-200">
        <div className="flex items-center gap-1 text-rose-500 font-extrabold text-xl">
          <span>air</span>
          <span className="text-neutral-900">cover</span>
        </div>
        <p className="text-sm text-neutral-600 mt-2">
          Every booking includes free protection from Host cancellations, listing inaccuracies, and other issues like trouble checking in.
        </p>
      </div>

      {/* Property Description */}
      <div className="py-6">
        <h3 className="text-lg font-semibold text-neutral-900 mb-3">
          About this space
        </h3>
        <p
          className={`text-neutral-700 leading-relaxed text-sm ${
            !isExpanded ? "line-clamp-4" : ""
          }`}
        >
          Welcome to Mirashya UG10! A luxurious, modern 1BHK serviced apartment located right in the prime heart of Candolim, Goa. Enjoy your own private indoor Jacuzzi tub after exploring the beach, fast 120 Mbps Wi-Fi, swimming pool access, 24/7 security, and peaceful surrounding greenery.
        </p>
        <button
          onClick={() => setIsExpanded((prev) => !prev)}
          className="mt-3 text-sm font-semibold underline underline-offset-4 text-neutral-900 flex items-center gap-1 hover:text-black"
        >
          <span>{isExpanded ? "Show less" : "Show more"}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
