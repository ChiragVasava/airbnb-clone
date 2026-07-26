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
              <path d="M20.33 3.08c1.5 2.24.96 5.55-1.38 9.9l-.12.2.18.18c.1.13.21.26.3.4l.23.38.14.02c.7.06 1.78-.11 2.87-.48.89-.3 1.78-.78 2.68-1.45l.66-.52a3 3 0 0 1 4.77 1.33l.12.44c.59 3.35.02 5.73-1.86 6.98-2.24 1.5-5.54.96-9.9-1.39a3 3 0 0 1-.27-.16l-.07.07-.39.3-.28.19V20c-.03.7.15 1.68.48 2.68.3.88.78 1.78 1.45 2.68l.26.33.26.33a3 3 0 0 1-.36 4.22C19 31 17.95 31 17 31h-.54l-1.39-.1c-1.24-.19-2.56-.65-3.36-1.84-1.5-2.25-.96-5.55 1.39-9.91.04-.09.1-.17.15-.25a4.12 4.12 0 0 1-.37-.4.82.82 0 0 0-.18-.23.5.5 0 0 0-.21-.11c-.7-.1-1.85.06-3.04.46-.88.3-1.78.78-2.68 1.45l-.66.52a3 3 0 0 1-4.77-1.33l-.12-.44c-.59-3.35-.02-5.73 1.86-6.98 2.24-1.5 5.55-.96 9.9 1.38l.1.05c.3-.3.55-.5.72-.61l.2-.13.03-.2c.06-.7-.11-1.78-.48-2.88a9.6 9.6 0 0 0-1.45-2.68l-.52-.66a3 3 0 0 1 1.33-4.77l.44-.12c3.35-.59 5.73-.02 6.98 1.86zm-5.31 16.8-.16.22c-2.04 3.77-2.5 6.45-1.49 7.85 1.13 1.55 4.63 1.55 5.44.77.38-.36.47-.89.2-1.31l-.37-.45a11.94 11.94 0 0 1-2.05-3.64 10.93 10.93 0 0 1-.59-3.03V20h-.14a4.01 4.01 0 0 1-.63-.07l-.21-.05zM4.09 13.52c-1.56 1.13-1.56 4.63-.78 5.44.36.38.9.46 1.32.19l.44-.36c1.2-.96 2.42-1.64 3.65-2.05 1.16-.4 2.33-.6 3.28-.6V16c0-.14 0-.28.02-.42l.08-.46-.16-.12c-3.78-2.03-6.46-2.5-7.85-1.48zm23.24-.36-.45.36c-1.2.96-2.41 1.64-3.64 2.05-1.15.38-2.3.6-3.24.6-.01.25-.05.5-.1.74l-.07.26.19.14c3.77 2.03 6.45 2.5 7.85 1.48 1.55-1.13 1.55-4.63.78-5.44-.36-.38-.9-.47-1.32-.19zM16 14a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM13.2 3.39c-.37.36-.46.89-.18 1.31l.36.45c.95 1.2 1.64 2.42 2.05 3.64.37 1.14.59 2.27.59 3.2l.54.05.3.05.2.05.1-.13c2.04-3.77 2.5-6.45 1.49-7.84-1.13-1.56-4.63-1.56-5.44-.78z" />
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
