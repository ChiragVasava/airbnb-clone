"use client";

import React from "react";
import { useApp } from "@/context/AppContext";

const previewAmenities = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6 text-neutral-800 shrink-0">
        <path d="M3 19h18M5 19V7a2 2 0 012-2h10a2 2 0 012 2v12M9 19v-4a1 1 0 011-1h4a1 1 0 011 1v4" />
      </svg>
    ),
    label: "Kitchen",
    strikethrough: false,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6 text-neutral-800 shrink-0">
        <path d="M5 12.55a11 11 0 0114.08 0M1.42 9a16 16 0 0121.16 0M8.53 16.11a6 6 0 016.95 0M12 20h.01" />
      </svg>
    ),
    label: "Wifi",
    strikethrough: false,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6 text-neutral-800 shrink-0">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
    label: "Dedicated workspace",
    strikethrough: false,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6 text-neutral-800 shrink-0">
        <path d="M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h11a2 2 0 012 2v3M17 21v-6M14 18h6M7 9h4" />
      </svg>
    ),
    label: "Free parking on premises",
    strikethrough: false,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6 text-neutral-800 shrink-0">
        <path d="M2 12h20M7 4v16M12 4v16M17 4v16" />
      </svg>
    ),
    label: "Pool",
    strikethrough: false,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6 text-neutral-800 shrink-0">
        <path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 7.3 7 6c-.29 1.3-1.14 2.8-2.29 3.06C3.57 10 3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/>
        <path d="M12.56 6.6A10.97 10.97 0 0014 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 01-11.91 4.97"/>
      </svg>
    ),
    label: "Hot tub",
    strikethrough: false,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6 text-neutral-800 shrink-0">
        <circle cx="11" cy="11" r="8" /><circle cx="11" cy="11" r="3"/>
        <path d="M21 21l-4.35-4.35"/>
      </svg>
    ),
    label: "Pets allowed",
    strikethrough: false,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6 text-neutral-800 shrink-0">
        <path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
      </svg>
    ),
    label: "Exterior security cameras on property",
    strikethrough: false,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6 text-neutral-400 shrink-0">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>
      </svg>
    ),
    label: "Carbon monoxide alarm",
    strikethrough: true,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6 text-neutral-400 shrink-0">
        <path d="M18 8h1a4 4 0 010 8h-1"/><path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z"/>
        <line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/>
        <line x1="14" y1="1" x2="14" y2="4"/>
        <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>
      </svg>
    ),
    label: "Smoke alarm",
    strikethrough: true,
  },
];

export default function AmenitiesSection() {
  const { setAmenitiesModalOpen } = useApp();

  return (
    <div id="section-amenities" className="py-8 border-b border-neutral-200">
      <h3 className="text-xl font-semibold text-neutral-900 mb-6">
        What this place offers
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 max-w-2xl mb-8">
        {previewAmenities.map((amenity) => (
          <div
            key={amenity.label}
            className={`flex items-center gap-4 ${amenity.strikethrough ? "text-neutral-400" : "text-neutral-800"}`}
          >
            {amenity.icon}
            <span className={`text-sm ${amenity.strikethrough ? "line-through" : ""}`}>
              {amenity.label}
            </span>
          </div>
        ))}
      </div>

      <button
        onClick={() => setAmenitiesModalOpen(true)}
        className="px-5 py-3 border border-neutral-800 rounded-xl text-sm font-semibold text-neutral-900 hover:bg-neutral-50 transition-colors"
      >
        Show all 50 amenities
      </button>
    </div>
  );
}
