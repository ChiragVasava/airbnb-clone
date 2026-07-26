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
            <svg viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="w-6 h-6 text-neutral-800 shrink-0" fill="currentColor">
              <path d="M25 2a1 1 0 0 1 .94.65l.03.1 1 4A1 1 0 0 1 26.11 8L26 8h-9v2h-2V8H5v20h3a5 5 0 0 1-.72-4.66l.1-.26 2.52-6.04-1.8-3.6a1 1 0 0 1 .78-1.43L9 12h14a1 1 0 0 1 .94 1.34l-.05.1L22.62 16H24a5 5 0 0 1 5 4.78V25h-2v-4a3 3 0 0 0-2.82-3H22.5l2.12 5.08A5 5 0 0 1 24 28h3v2H4a1 1 0 0 1-1-.88V3a1 1 0 0 1 .88-1H4zM12.65 22a6.64 6.64 0 0 0-2.91.63l-.5 1.22a3 3 0 0 0-.2.68l-.03.23L9 25a3 3 0 0 0 2.82 3h8.19l.23-.01a3 3 0 0 0 2.6-2.02c-1.7-.12-2.93-.67-4.84-1.9l-.37-.23c-2.14-1.4-3.18-1.84-4.98-1.84zm7.68-4h-8.66l-.92 2.19a9.06 9.06 0 0 1 1.9-.19c2.19 0 3.51.52 5.75 1.95l.38.25c1.74 1.13 2.74 1.62 4.03 1.76l-.04-.11zm1.05-4H10.62l1 2h8.76zm2.84-10H5v2h19.72z" />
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
            <svg viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="w-6 h-6 text-neutral-800 shrink-0" fill="currentColor">
              <path d="M17 1v4.03l4.03-2.32 1 1.73L17 7.34v6.93l6-3.47V5h2v4.65l3.49-2.02 1 1.74L26 11.38l4.03 2.33-1 1.73-5.03-2.9L18 16l6 3.46 5.03-2.9 1 1.73L26 20.62l3.49 2.01-1 1.74L25 22.35V27h-2v-5.8l-6-3.47v6.93l5.03 2.9-1 1.73L17 26.97V31h-2v-4.03l-4.03 2.32-1-1.73 5.03-2.9v-6.93L9 21.2V27H7v-4.65l-3.49 2.02-1-1.74L6 20.62l-4.03-2.33 1-1.73L8 19.46 14 16l-6-3.46-5.03 2.9-1-1.73L6 11.38 2.51 9.37l1-1.74L7 9.65V5h2v5.8l6 3.47V7.34l-5.03-2.9 1-1.73L15 5.03V1z" />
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
            <svg viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" className="w-6 h-6 text-neutral-800 shrink-0" fill="currentColor">
              <path d="M14 27v.2a4 4 0 0 1-3.8 3.8H4v-2h6.15a2 2 0 0 0 1.84-1.84L12 27zM10 1c.54 0 1.07.05 1.58.14l.38.07 17.45 3.65a2 2 0 0 1 1.58 1.79l.01.16v6.38a2 2 0 0 1-1.43 1.91l-.16.04-13.55 2.83 1.76 6.5A2 2 0 0 1 15.87 27l-.18.01h-3.93a2 2 0 0 1-1.88-1.32l-.05-.15-1.88-6.76A9 9 0 0 1 10 1zm5.7 24-1.8-6.62-1.81.38a9 9 0 0 1-1.67.23h-.33L11.76 25zM10 3a7 7 0 1 0 1.32 13.88l.33-.07L29 13.18V6.8L11.54 3.17A7.03 7.03 0 0 0 10 3zm0 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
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
