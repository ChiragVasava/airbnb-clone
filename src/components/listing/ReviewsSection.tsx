"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function ReviewsSection() {
  const { showToast } = useApp();
  const [expandedReview, setExpandedReview] = useState<string | null>(null);

  const filterChips = [
    { label: "Comfort", count: 6, icon: "/assets/imgi_12_comfort-BoJJz5fb.png" },
    { label: "Accuracy", count: 5, icon: "/assets/imgi_13_accuracy-B8447eEi.png" },
    { label: "Hot tub", count: 5, icon: "/assets/imgi_14_hot-tub-4o-tIDDT.png" },
    { label: "Condition", count: 4, icon: "/assets/imgi_15_condition-PX0KxIJO.png" },
    { label: "Hospitality", count: 8, icon: "/assets/imgi_16_hospitality-C9qsc0eP.png" },
    { label: "Cleanliness", count: 4, icon: "/assets/imgi_17_cleanliness-BIlrxNNY.png" },
    { label: "Amenities", count: 2, icon: "/assets/imgi_18_amenities-CEd_jKqz.png" },
    { label: "Decor", count: 2, icon: "/assets/imgi_19_decor-Cm2Yujlh.png" },
    { label: "Indoor spaces", count: 2, icon: "/assets/imgi_20_indoor-spaces-D2ZXDFzX.png" },
    { label: "Location", count: 2, icon: "/assets/imgi_21_location-BAuedOtF.png" },
  ];

  return (
    <div id="section-reviews" className="py-12 border-b border-neutral-200 flex flex-col gap-10">
      {/* Top Laurel Wreath Badge Header */}
      <div className="flex flex-col items-center text-center gap-2">
        <div className="flex items-center justify-center gap-3">
          <div className="relative w-10 h-16">
            <Image
              src="/assets/imgi_10_laurel-left-tTZ2KVHg.png"
              alt="Laurel left"
              fill
              className="object-contain"
            />
          </div>
          <span className="text-7xl font-extrabold text-neutral-900 tracking-tight">
            4.95
          </span>
          <div className="relative w-10 h-16">
            <Image
              src="/assets/imgi_11_laurel-right-DyXflTCi.png"
              alt="Laurel right"
              fill
              className="object-contain"
            />
          </div>
        </div>

        <h3 className="text-xl font-bold text-neutral-900 mt-2">Guest favourite</h3>
        <p className="text-sm text-neutral-600 max-w-sm">
          This home is a guest favourite based on ratings, reviews and reliability
        </p>
        <button
          onClick={() => showToast("How reviews work explanation")}
          className="text-sm font-semibold underline text-neutral-900 hover:text-black mt-1"
        >
          How reviews work
        </button>
      </div>

      {/* 7 Breakdown Columns Grid (Matching Screenshot 023158) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 divide-x divide-neutral-200 border-y border-neutral-200 py-6 text-center">
        {/* Column 1: Overall rating */}
        <div className="px-2 flex flex-col justify-between">
          <span className="text-xs font-semibold text-neutral-900 block mb-2">
            Overall rating
          </span>
          <div className="flex flex-col gap-1 text-[10px] text-neutral-500 font-bold">
            <div className="flex items-center gap-1">
              <span>5</span>
              <div className="h-1.5 w-full bg-neutral-900 rounded-full" />
            </div>
            <div className="flex items-center gap-1">
              <span>4</span>
              <div className="h-1.5 w-full bg-neutral-200 rounded-full" />
            </div>
            <div className="flex items-center gap-1">
              <span>3</span>
              <div className="h-1.5 w-full bg-neutral-200 rounded-full" />
            </div>
            <div className="flex items-center gap-1">
              <span>2</span>
              <div className="h-1.5 w-full bg-neutral-200 rounded-full" />
            </div>
            <div className="flex items-center gap-1">
              <span>1</span>
              <div className="h-1.5 w-full bg-neutral-200 rounded-full" />
            </div>
          </div>
        </div>

        {/* Column 2: Cleanliness */}
        <div className="px-2 flex flex-col justify-between items-center">
          <span className="text-xs font-semibold text-neutral-900">Cleanliness</span>
          <span className="text-base font-bold text-neutral-900">5.0</span>
          <div className="relative w-6 h-6 my-1">
            <Image src="/assets/imgi_17_cleanliness-BIlrxNNY.png" alt="Cleanliness" fill className="object-contain" />
          </div>
        </div>

        {/* Column 3: Accuracy */}
        <div className="px-2 flex flex-col justify-between items-center">
          <span className="text-xs font-semibold text-neutral-900">Accuracy</span>
          <span className="text-base font-bold text-neutral-900">5.0</span>
          <div className="relative w-6 h-6 my-1">
            <Image src="/assets/imgi_13_accuracy-B8447eEi.png" alt="Accuracy" fill className="object-contain" />
          </div>
        </div>

        {/* Column 4: Check-in */}
        <div className="px-2 flex flex-col justify-between items-center">
          <span className="text-xs font-semibold text-neutral-900">Check-in</span>
          <span className="text-base font-bold text-neutral-900">5.0</span>
          <div className="relative w-6 h-6 my-1">
            <Image src="/assets/imgi_16_hospitality-C9qsc0eP.png" alt="Check-in" fill className="object-contain" />
          </div>
        </div>

        {/* Column 5: Communication */}
        <div className="px-2 flex flex-col justify-between items-center">
          <span className="text-xs font-semibold text-neutral-900">Communication</span>
          <span className="text-base font-bold text-neutral-900">5.0</span>
          <div className="relative w-6 h-6 my-1">
            <Image src="/assets/imgi_12_comfort-BoJJz5fb.png" alt="Communication" fill className="object-contain" />
          </div>
        </div>

        {/* Column 6: Location */}
        <div className="px-2 flex flex-col justify-between items-center">
          <span className="text-xs font-semibold text-neutral-900">Location</span>
          <span className="text-base font-bold text-neutral-900">4.8</span>
          <div className="relative w-6 h-6 my-1">
            <Image src="/assets/imgi_21_location-BAuedOtF.png" alt="Location" fill className="object-contain" />
          </div>
        </div>

        {/* Column 7: Value */}
        <div className="px-2 flex flex-col justify-between items-center">
          <span className="text-xs font-semibold text-neutral-900">Value</span>
          <span className="text-base font-bold text-neutral-900">4.8</span>
          <div className="relative w-6 h-6 my-1">
            <Image src="/assets/imgi_15_condition-PX0KxIJO.png" alt="Value" fill className="object-contain" />
          </div>
        </div>
      </div>

      {/* Horizontal Pill Tag Filter Chips */}
      <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-1">
        {filterChips.map((chip) => (
          <button
            key={chip.label}
            onClick={() => showToast(`Filtered by ${chip.label}`)}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-300 hover:border-neutral-900 bg-white text-xs font-semibold text-neutral-900 shrink-0 transition-colors shadow-sm"
          >
            <div className="relative w-4 h-4 shrink-0">
              <Image src={chip.icon} alt={chip.label} fill className="object-contain" />
            </div>
            <span>{chip.label}</span>
            <span className="text-neutral-500 font-normal">{chip.count}</span>
          </button>
        ))}
      </div>

      {/* 2-Column Reviews Grid (Matching Screenshot 023218 & 024251) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Review 1: Amit */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#f4ebd0] text-amber-900 font-bold flex items-center justify-center text-sm">
              A
            </div>
            <div>
              <h4 className="text-sm font-bold text-neutral-900">Amit</h4>
              <p className="text-xs text-neutral-500 font-medium">2 months on Airbnb</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-neutral-700 font-semibold mt-1">
            <div className="flex text-neutral-900">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-neutral-900 text-neutral-900" />
              ))}
            </div>
            <span>·</span>
            <span className="text-neutral-600 font-normal">1 week ago</span>
          </div>
          <p className="text-sm text-neutral-700 leading-relaxed font-normal">
            Very helpful and responsive team. Safe and peaceful stay. Loved everything about the property.
          </p>
        </div>

        {/* Review 2: Aheesh */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 border border-neutral-200">
              <Image src="/assets/imgi_23_rev2-BvcI4fYl.jpg" alt="Aheesh" fill className="object-cover" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-neutral-900">Aheesh</h4>
              <p className="text-xs text-neutral-500 font-medium">3 years on Airbnb</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-neutral-700 font-semibold mt-1">
            <div className="flex text-neutral-900">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-neutral-900 text-neutral-900" />
              ))}
            </div>
            <span>·</span>
            <span className="text-neutral-600 font-normal">2 weeks ago</span>
          </div>
          <p className="text-sm text-neutral-700 leading-relaxed font-normal">
            We had a wonderful stay. The apartment was clean, comfortable, and exactly as shown in the photos. The host was very responsive and helpful throughout our stay. We would definitely recommend this place and would love to stay here again.{expandedReview === "aheesh" && " We are so happy to hear you had a wonderful experience and we look forward to having you back!"}          </p>
          {expandedReview !== "aheesh" ? (
            <button
              onClick={() => setExpandedReview("aheesh")}
              className="text-sm font-semibold underline text-neutral-900 w-fit hover:text-black mt-1"
            >
              Show more
            </button>
          ) : (
            <button
              onClick={() => setExpandedReview(null)}
              className="text-sm font-semibold underline text-neutral-900 w-fit hover:text-black mt-1"
            >
              Show less
            </button>
          )}
        </div>

        {/* Review 3: Samiksha */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 border border-neutral-200">
              <Image src="/assets/imgi_24_default.jpg" alt="Samiksha" fill className="object-cover" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-neutral-900">Samiksha</h4>
              <p className="text-xs text-neutral-500 font-medium">8 months on Airbnb</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-neutral-700 font-semibold mt-1">
            <div className="flex text-neutral-900">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-neutral-900 text-neutral-900" />
              ))}
            </div>
            <span>·</span>
            <span className="text-neutral-600 font-normal">May 2026</span>
          </div>
          <p className="text-sm text-neutral-700 leading-relaxed font-normal">
            the host nitish was really great help
          </p>
        </div>

        {/* Review 4: Vedant */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-900 font-bold flex items-center justify-center text-sm">
              V
            </div>
            <div>
              <h4 className="text-sm font-bold text-neutral-900">Vedant</h4>
              <p className="text-xs text-neutral-500 font-medium">4 years on Airbnb</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-neutral-700 font-semibold mt-1">
            <div className="flex text-neutral-900">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-neutral-900 text-neutral-900" />
              ))}
            </div>
            <span>·</span>
            <span className="text-neutral-600 font-normal">May 2026</span>
          </div>
          <p className="text-sm text-neutral-700 leading-relaxed font-normal">
            We had an amazing stay at this property in Goa! The entire home was spotless and exceptionally well-maintained, making us feel comfortable from the moment we arrived. The cleanliness standards were truly impressive, with every corner of the house looking fresh and pristine...
            {expandedReview === "vedant" && (
              <span className="block mt-2">
                The highlight of our stay was definitely the jacuzzi. It was clean, well-kept, and the perfect place to relax after a day of exploring Goa. It added a luxurious touch to our vacation and made our experience even more memorable.
                The property was exactly as described, well-equipped, and offered a peaceful atmosphere. We would highly recommend this place to anyone looking for a comfortable, clean, and relaxing stay in Goa. Looking forward to visiting again!
              </span>
            )}
          </p>
          {expandedReview !== "vedant" ? (
            <button
              onClick={() => setExpandedReview("vedant")}
              className="text-sm font-bold underline text-neutral-900 w-fit hover:text-black mt-1"
            >
              Show more
            </button>
          ) : (
            <button
              onClick={() => setExpandedReview(null)}
              className="text-sm font-bold underline text-neutral-900 w-fit hover:text-black mt-1"
            >
              Show less
            </button>
          )}
        </div>

        {/* Review 5: Vaibhav S */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 border border-neutral-200">
              <Image src="/assets/imgi_25_default.jpg" alt="Vaibhav S" fill className="object-cover" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-neutral-900">Vaibhav S</h4>
              <p className="text-xs text-neutral-500 font-medium">3 years on Airbnb</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-neutral-700 font-semibold mt-1">
            <div className="flex text-neutral-900">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-neutral-900 text-neutral-900" />
              ))}
            </div>
            <span>·</span>
            <span className="text-neutral-600 font-normal">May 2026</span>
          </div>
          <p className="text-sm text-neutral-700 leading-relaxed font-normal">
            Great great experience living out there , can&apos;t expect more , will always look for it in the future and will recommend my friends too.
          </p>
        </div>

        {/* Review 6: Mohd */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 border border-neutral-200">
              <Image src="/assets/imgi_27_default.jpg" alt="Mohd" fill className="object-cover" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-neutral-900">Mohd</h4>
              <p className="text-xs text-neutral-500 font-medium">5 years on Airbnb</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-neutral-700 font-semibold mt-1">
            <div className="flex text-neutral-900">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-neutral-900 text-neutral-900" />
              ))}
            </div>
            <span>·</span>
            <span className="text-neutral-600 font-normal">May 2026</span>
          </div>
          <p className="text-sm text-neutral-700 leading-relaxed font-normal">
            Great place. Exactly as described in the listing.
          </p>
        </div>
      </div>

      <button
        onClick={() => showToast("Showing all 19 reviews")}
        className="w-fit px-6 py-3 border border-neutral-900 rounded-xl text-sm font-semibold text-neutral-900 hover:bg-neutral-100 transition-colors"
      >
        Show all 19 reviews
      </button>
    </div>
  );
}
