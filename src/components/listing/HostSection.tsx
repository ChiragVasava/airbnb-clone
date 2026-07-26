"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Star, ChevronRight } from "lucide-react";
import { listingData } from "@/lib/mockData";
import { useApp } from "@/context/AppContext";

export default function HostSection() {
  const [expanded, setExpanded] = useState(false);
  const { showToast } = useApp();

  return (
    <div>
      {/* ── Title ── */}
      <div className="py-6 border-b border-neutral-200">
        <h2 className="text-xl font-semibold text-neutral-900">
          Entire serviced apartment in Candolim, India
        </h2>
        <p className="text-sm text-neutral-600 mt-1">
          {listingData.specs.guests} guests · {listingData.specs.bedrooms} bedroom · {listingData.specs.beds} bed · {listingData.specs.baths} bathroom
        </p>
      </div>

      {/* ── Guest Favourite Banner ── matches reference 022919 exactly */}
      <div className="my-6 px-5 py-4 rounded-2xl border border-neutral-200 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {/* Laurel + text */}
          <div className="flex items-center gap-1">
            <div className="relative w-7 h-9">
              <Image
                src="/assets/imgi_10_laurel-left-tTZ2KVHg.png"
                alt="Guest favourite"
                fill
                className="object-contain"
              />
            </div>
            <div className="text-center leading-tight px-0.5">
              <div className="text-sm font-bold text-neutral-900">Guest</div>
              <div className="text-sm font-bold text-neutral-900">favourite</div>
            </div>
            <div className="relative w-7 h-9">
              <Image
                src="/assets/imgi_11_laurel-right-DyXflTCi.png"
                alt=""
                fill
                className="object-contain"
              />
            </div>
          </div>
          <p className="text-sm text-neutral-700 max-w-[220px] hidden sm:block">
            One of the most loved homes on Airbnb, according to guests
          </p>
        </div>

        <div className="flex items-center gap-0 divide-x divide-neutral-200 shrink-0">
          <div className="pr-4 text-center">
            <div className="text-xl font-bold text-neutral-900">{listingData.rating}</div>
            <div className="flex items-center justify-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-2.5 h-2.5 fill-neutral-900 text-neutral-900" />
              ))}
            </div>
          </div>
          <div className="pl-4 text-center">
            <div className="text-xl font-bold text-neutral-900">{listingData.reviewsCount}</div>
            <div className="text-xs text-neutral-700 underline font-medium">Reviews</div>
          </div>
        </div>
      </div>

      {/* ── Host Row ── */}
      <div className="flex items-center gap-4 py-6 border-b border-neutral-200">
        <div className="relative w-11 h-11 rounded-full overflow-hidden shrink-0">
          <Image
            src={listingData.host.avatar}
            alt={listingData.host.name}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <div className="text-base font-semibold text-neutral-900">
            Hosted by {listingData.host.name}
          </div>
          <div className="text-xs text-neutral-500">
            {listingData.host.yearsHosting} years hosting
          </div>
        </div>
      </div>

      {/* ── Highlights ── */}
      <div className="py-6 border-b border-neutral-200 flex flex-col gap-5">
        {/* Outdoor entertainment */}
        <div className="flex items-start gap-4">
          <div className="shrink-0 mt-0.5">
            <svg className="w-6 h-6 text-neutral-800" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/>
              <line x1="4" y1="22" x2="4" y2="15"/>
            </svg>
          </div>
          <div>
            <div className="text-sm font-semibold text-neutral-900">Outdoor entertainment</div>
            <div className="text-sm text-neutral-500">The pool and alfresco dining are great for summer trips.</div>
          </div>
        </div>

        {/* Designed for staying cool */}
        <div className="flex items-start gap-4">
          <div className="shrink-0 mt-0.5">
            <svg className="w-6 h-6 text-neutral-800" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 12c.828 0 1.5-.672 1.5-1.5s-.672-1.5-1.5-1.5-1.5.672-1.5 1.5.672 1.5 1.5 1.5z" fill="currentColor" stroke="none"/>
              <path d="M12 2C9 2 7 4 7 7c0 1.66.67 3.16 1.75 4.25"/>
              <path d="M22 12c0-3-2-5-5-5-1.66 0-3.16.67-4.25 1.75"/>
              <path d="M12 22c3 0 5-2 5-5 0-1.66-.67-3.16-1.75-4.25"/>
              <path d="M2 12c0 3 2 5 5 5 1.66 0 3.16-.67 4.25-1.75"/>
            </svg>
          </div>
          <div>
            <div className="text-sm font-semibold text-neutral-900">Designed for staying cool</div>
            <div className="text-sm text-neutral-500">Beat the heat with the A/C and ceiling fan.</div>
          </div>
        </div>

        {/* Self check-in */}
        <div className="flex items-start gap-4">
          <div className="shrink-0 mt-0.5">
            <svg className="w-6 h-6 text-neutral-800" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
              <polyline points="10 17 15 12 10 7"/>
              <line x1="15" y1="12" x2="3" y2="12"/>
            </svg>
          </div>
          <div>
            <div className="text-sm font-semibold text-neutral-900">Self check-in</div>
            <div className="text-sm text-neutral-500">You can check in with the building staff.</div>
          </div>
        </div>
      </div>

      {/* ── Translation Banner + Description ── */}
      <div className="py-6 border-b border-neutral-200 flex flex-col gap-4">
        <div className="p-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm text-neutral-700">
          Some info has been automatically translated.{" "}
          <button
            onClick={() => showToast("Showing original text")}
            className="underline font-semibold text-neutral-900"
          >
            Show original
          </button>
        </div>

        <p className="text-sm text-neutral-700 leading-relaxed">
          🌴 Plan Your Relaxing Holiday at Amor De Goa by Mirashya Homes! ✨ Stay in this cozy 1BHK in the heart of Candolim, featuring a private jacuzzi 🛁 for the perfect unwind.
          {expanded
            ? " Enjoy high-speed WiFi 💻, Smart TV 📺, pet-friendly comfort 🐾, and stylish interiors. Just minutes from Candolim Beach 🏖️, popular cafés, restaurants, and nightlife 🍹, it's ideal for couples seeking romance, relaxation, and a touch of luxury in North Goa. 💖🌴"
            : ""}
        </p>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 text-sm font-semibold underline text-neutral-900 w-fit"
        >
          <span>{expanded ? "Show less" : "Show more"}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
