"use client";

import React from "react";
import {
  Wifi,
  Tv,
  Car,
  Wind,
  Utensils,
  Bath,
  Laptop,
  Building,
  Waves,
  Sparkles,
} from "lucide-react";
import { listingData } from "@/lib/mockData";
import { useApp } from "@/context/AppContext";

export default function AmenitiesSection() {
  const { showToast } = useApp();

  const getAmenityIcon = (name: string) => {
    switch (name) {
      case "HotTub":
        return <Bath className="w-6 h-6 text-neutral-800" />;
      case "Wifi":
        return <Wifi className="w-6 h-6 text-neutral-800" />;
      case "Pool":
        return <Waves className="w-6 h-6 text-neutral-800" />;
      case "AirConditioning":
        return <Wind className="w-6 h-6 text-neutral-800" />;
      case "Kitchen":
        return <Utensils className="w-6 h-6 text-neutral-800" />;
      case "Parking":
        return <Car className="w-6 h-6 text-neutral-800" />;
      case "TV":
        return <Tv className="w-6 h-6 text-neutral-800" />;
      case "Workspace":
        return <Laptop className="w-6 h-6 text-neutral-800" />;
      case "Elevator":
        return <Building className="w-6 h-6 text-neutral-800" />;
      default:
        return <Sparkles className="w-6 h-6 text-neutral-800" />;
    }
  };

  return (
    <div className="py-8 border-b border-neutral-200">
      <h3 className="text-xl font-semibold text-neutral-900 mb-6">
        What this place offers
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
        {listingData.amenities.map((item, index) => (
          <div key={index} className="flex items-center gap-4 py-2">
            {getAmenityIcon(item.iconName)}
            <span className="text-base text-neutral-800 font-normal">
              {item.title}
            </span>
          </div>
        ))}
      </div>

      <button
        onClick={() => showToast("All 28 amenities modal opened")}
        className="mt-6 px-6 py-3 border border-neutral-900 rounded-xl text-sm font-semibold text-neutral-900 hover:bg-neutral-100 transition-colors"
      >
        Show all 28 amenities
      </button>
    </div>
  );
}
