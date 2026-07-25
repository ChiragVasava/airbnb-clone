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
                    {/* Generic amenity icon placeholder */}
                    <svg
                      className={`w-6 h-6 shrink-0 ${!item.available ? "text-neutral-400" : "text-neutral-800"}`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <rect x="3" y="3" width="7" height="7" rx="1" />
                      <rect x="14" y="3" width="7" height="7" rx="1" />
                      <rect x="3" y="14" width="7" height="7" rx="1" />
                      <rect x="14" y="14" width="7" height="7" rx="1" />
                    </svg>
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
