"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";
import { useApp } from "@/context/AppContext";

const amenityCategories = [
  {
    name: "Bathroom",
    items: [
      { name: "Hairdryer", available: true },
      { name: "Cleaning products", available: true },
      { name: "Shampoo", available: true },
      { name: "Hot water", available: true },
      { name: "Shower gel", available: true },
    ],
  },
  {
    name: "Bedroom and laundry",
    items: [
      { name: "Washing machine", available: true },
      { name: "Hangers", available: true },
      { name: "Bed linen", available: true },
      { name: "Room-darkening blinds", available: true },
      { name: "Iron", available: true },
      { name: "Clothes storage", available: true },
      { name: "Cot", available: true },
    ],
  },
  {
    name: "Entertainment",
    items: [
      { name: "TV", available: true },
    ],
  },
  {
    name: "Family",
    items: [
      { name: "Cot", available: true },
    ],
  },
  {
    name: "Heating and cooling",
    items: [
      { name: "Air conditioning", available: true },
      { name: "Ceiling fan", available: true },
    ],
  },
  {
    name: "Home safety",
    items: [
      { name: "Exterior security cameras on property", available: true },
      { name: "Carbon monoxide alarm", available: false },
      { name: "Smoke alarm", available: false },
    ],
  },
  {
    name: "Internet and office",
    items: [
      { name: "Wifi", available: true },
      { name: "Dedicated workspace", available: true },
    ],
  },
  {
    name: "Kitchen and dining",
    items: [
      { name: "Kitchen", available: true },
      { name: "Fridge", available: true },
      { name: "Freezer", available: true },
      { name: "Microwave", available: true },
      { name: "Cooking basics", available: true },
      { name: "Crockery and cutlery", available: true },
      { name: "Kettle", available: true },
      { name: "Coffee", available: true },
      { name: "Wine glasses", available: true },
      { name: "Toaster", available: true },
      { name: "Blender", available: true },
      { name: "Cooker", available: true },
    ],
  },
  {
    name: "Location features",
    items: [
      { name: "Private entrance", available: true },
    ],
  },
  {
    name: "Outdoor",
    items: [
      { name: "Patio or balcony", available: true },
      { name: "Outdoor dining area", available: true },
    ],
  },
  {
    name: "Parking and facilities",
    items: [
      { name: "Free parking on premises", available: true },
      { name: "Pool", available: true },
      { name: "Hot tub", available: true },
      { name: "Gym", available: true },
    ],
  },
  {
    name: "Services",
    items: [
      { name: "Pets allowed", available: true },
      { name: "Cleaning available during stay", available: true },
      { name: "Long-term stays allowed", available: true },
      { name: "Self check-in", available: true },
    ],
  },
];

export default function AmenitiesModal() {
  const { amenitiesModalOpen, setAmenitiesModalOpen } = useApp();

  useEffect(() => {
    if (!amenitiesModalOpen) return;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAmenitiesModalOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [amenitiesModalOpen, setAmenitiesModalOpen]);

  if (!amenitiesModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={() => setAmenitiesModalOpen(false)}
      />

      {/* Modal Panel */}
      <div className="relative bg-white w-full max-w-2xl max-h-[90vh] rounded-2xl overflow-hidden flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 shrink-0">
          <button
            onClick={() => setAmenitiesModalOpen(false)}
            className="p-2 rounded-full hover:bg-neutral-100 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5 text-neutral-700" />
          </button>
          <span className="text-base font-semibold text-neutral-900 mx-auto">
            What this place offers
          </span>
          <div className="w-9" />
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto px-8 py-6 flex flex-col gap-8">
          {amenityCategories.map((cat) => (
            <div key={cat.name}>
              <h3 className="text-lg font-semibold text-neutral-900 mb-4">{cat.name}</h3>
              <div className="flex flex-col gap-4 border-b border-neutral-200 pb-6">
                {cat.items.map((item) => (
                  <div
                    key={item.name}
                    className={`flex items-center gap-4 ${!item.available ? "opacity-40" : ""}`}
                  >
                    {/* Category-matched amenity SVG icon */}
                    <div className={`w-6 h-6 shrink-0 flex items-center justify-center ${!item.available ? "text-neutral-400" : "text-neutral-800"}`}>
                      {item.name.includes("Wifi") ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6"><path d="M5 12.55a11 11 0 0114.08 0M1.42 9a16 16 0 0121.16 0M8.53 16.11a6 6 0 016.95 0M12 20h.01" /></svg>
                      ) : item.name.includes("Kitchen") || item.name.includes("Fridge") || item.name.includes("Freezer") || item.name.includes("Microwave") || item.name.includes("Kettle") || item.name.includes("Coffee") || item.name.includes("Toaster") || item.name.includes("Cooker") ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6"><path d="M3 19h18M5 19V7a2 2 0 012-2h10a2 2 0 012 2v12M9 19v-4a1 1 0 011-1h4a1 1 0 011 1v4" /></svg>
                      ) : item.name.includes("TV") ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></svg>
                      ) : item.name.includes("Air conditioning") || item.name.includes("fan") ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6"><path d="M12 12c.828 0 1.5-.672 1.5-1.5s-.672-1.5-1.5-1.5-1.5.672-1.5 1.5.672 1.5 1.5 1.5z" fill="currentColor" stroke="none"/><path d="M12 2C9 2 7 4 7 7c0 1.66.67 3.16 1.75 4.25"/><path d="M22 12c0-3-2-5-5-5-1.66 0-3.16.67-4.25 1.75"/><path d="M12 22c3 0 5-2 5-5 0-1.66-.67-3.16-1.75-4.25"/><path d="M2 12c0 3 2 5 5 5 1.66 0 3.16-.67 4.25-1.75"/></svg>
                      ) : item.name.includes("Pool") ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6"><path d="M2 12h20M7 4v16M12 4v16M17 4v16" /></svg>
                      ) : item.name.includes("Hot tub") ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6"><path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 7.3 7 6c-.29 1.3-1.14 2.8-2.29 3.06C3.57 10 3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0014 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 01-11.91 4.97"/></svg>
                      ) : item.name.includes("parking") ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6"><path d="M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h11a2 2 0 012 2v3M17 21v-6M14 18h6M7 9h4" /></svg>
                      ) : item.name.includes("alarm") ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>
                      ) : (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6"><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M9 12h6M12 9v6" /></svg>
                      )}
                    </div>
                    <span
                      className={`text-sm ${!item.available ? "line-through text-neutral-400" : "text-neutral-800"}`}
                    >
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
