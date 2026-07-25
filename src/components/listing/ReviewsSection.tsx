"use client";

import React from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import { listingData } from "@/lib/mockData";
import { useApp } from "@/context/AppContext";

export default function ReviewsSection() {
  const { showToast } = useApp();

  return (
    <div className="py-8 border-b border-neutral-200">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <Star className="w-5 h-5 fill-neutral-900 text-neutral-900" />
        <h3 className="text-xl font-semibold text-neutral-900">
          {listingData.rating} · {listingData.reviewsCount} reviews
        </h3>
      </div>

      {/* Category Ratings Bar Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 py-4 mb-8 border-y border-neutral-200 divide-x divide-neutral-100">
        {listingData.metrics.map((metric, idx) => (
          <div key={idx} className="flex flex-col items-center text-center p-2">
            <span className="text-xs font-semibold text-neutral-600 mb-1">
              {metric.name}
            </span>
            <span className="text-lg font-bold text-neutral-900">
              {metric.score}
            </span>
            <Image
              src={metric.icon}
              alt={metric.name}
              width={32}
              height={32}
              className="object-contain mt-2 opacity-80"
            />
          </div>
        ))}
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {listingData.reviews.map((rev) => (
          <div key={rev.id} className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <Image
                src={rev.avatar}
                alt={rev.author}
                width={48}
                height={48}
                className="rounded-full object-cover border border-neutral-200"
              />
              <div>
                <h4 className="text-sm font-semibold text-neutral-900">
                  {rev.author}
                </h4>
                <p className="text-xs text-neutral-500">
                  {rev.date} · {rev.stayDuration}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-0.5">
              {[...Array(rev.rating)].map((_, i) => (
                <Star
                  key={i}
                  className="w-3 h-3 fill-neutral-900 text-neutral-900"
                />
              ))}
            </div>

            <p className="text-sm text-neutral-700 leading-relaxed">
              {rev.comment}
            </p>
          </div>
        ))}
      </div>

      <button
        onClick={() => showToast("Showing all 128 reviews")}
        className="mt-8 px-6 py-3 border border-neutral-900 rounded-xl text-sm font-semibold text-neutral-900 hover:bg-neutral-100 transition-colors"
      >
        Show all {listingData.reviewsCount} reviews
      </button>
    </div>
  );
}
