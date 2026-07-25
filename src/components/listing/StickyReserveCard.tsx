"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Star, ChevronDown, Plus, Minus } from "lucide-react";
import { listingData } from "@/lib/mockData";
import { useApp } from "@/context/AppContext";

export default function StickyReserveCard() {
  const {
    checkIn,
    setCheckIn,
    checkOut,
    setCheckOut,
    guests,
    setGuests,
    guestOpen,
    setGuestOpen,
    showToast,
  } = useApp();

  const [hasDiscount, setHasDiscount] = useState(false);

  // Calculate number of nights
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const diffTime = Math.abs(end.getTime() - start.getTime());
  const nights = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

  const basePrice = listingData.pricePerNight * (hasDiscount ? 0.9 : 1);
  const nightsTotal = basePrice * nights;
  const grandTotal = nightsTotal + listingData.cleaningFee + listingData.serviceFee;

  const totalGuestsCount = guests.adults + guests.children;

  const handleGuestChange = (type: keyof typeof guests, delta: number) => {
    setGuests((prev) => {
      const current = prev[type];
      const next = Math.max(0, current + delta);
      if (type === "adults" && next === 0) return prev; // min 1 adult
      if (prev.adults + prev.children + (type === "adults" ? delta : 0) > listingData.specs.guests) {
        showToast(`Maximum capacity is ${listingData.specs.guests} guests`);
        return prev;
      }
      return { ...prev, [type]: next };
    });
  };

  return (
    <div className="sticky top-28 rounded-2xl border border-neutral-300 shadow-xl bg-white p-6 transition-all duration-300">
      {/* Discount Claim Banner */}
      {!hasDiscount && (
        <div className="mb-4 p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Image
              src="/assets/discount.svg"
              alt="Discount"
              width={24}
              height={24}
              className="object-contain"
            />
            <span className="text-xs font-semibold text-rose-700">
              Get 10% off your first stay!
            </span>
          </div>
          <button
            onClick={() => {
              setHasDiscount(true);
              showToast("10% discount applied!");
            }}
            className="text-xs font-bold bg-rose-500 text-white px-3 py-1.5 rounded-lg hover:bg-rose-600 transition-colors"
          >
            Claim
          </button>
        </div>
      )}

      {/* Price Header */}
      <div className="flex items-baseline justify-between mb-4">
        <div className="flex items-baseline gap-1.5">
          <span className="text-2xl font-bold text-neutral-900">
            ₹{Math.round(basePrice).toLocaleString("en-IN")}
          </span>
          <span className="text-sm font-normal text-neutral-600">night</span>
          {hasDiscount && (
            <span className="text-xs text-neutral-400 line-through ml-1">
              ₹{listingData.pricePerNight.toLocaleString("en-IN")}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 text-xs font-semibold text-neutral-900">
          <Star className="w-3.5 h-3.5 fill-neutral-900 text-neutral-900" />
          <span>{listingData.rating}</span>
          <span className="text-neutral-400">·</span>
          <span className="underline">{listingData.reviewsCount} reviews</span>
        </div>
      </div>

      {/* Date & Guest Selection Box */}
      <div className="border border-neutral-400 rounded-xl overflow-hidden mb-4">
        <div className="grid grid-cols-2 border-b border-neutral-400 divide-x divide-neutral-400">
          <div className="p-2.5">
            <label className="text-[10px] font-bold tracking-wider uppercase text-neutral-800 block">
              CHECK-IN
            </label>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="text-xs font-medium text-neutral-800 bg-transparent w-full focus:outline-none cursor-pointer"
            />
          </div>
          <div className="p-2.5">
            <label className="text-[10px] font-bold tracking-wider uppercase text-neutral-800 block">
              CHECKOUT
            </label>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="text-xs font-medium text-neutral-800 bg-transparent w-full focus:outline-none cursor-pointer"
            />
          </div>
        </div>

        {/* Guests Dropdown */}
        <div className="relative">
          <div
            onClick={() => setGuestOpen(!guestOpen)}
            className="p-2.5 flex items-center justify-between cursor-pointer hover:bg-neutral-50"
          >
            <div>
              <label className="text-[10px] font-bold tracking-wider uppercase text-neutral-800 block">
                GUESTS
              </label>
              <span className="text-xs font-medium text-neutral-800">
                {totalGuestsCount} {totalGuestsCount === 1 ? "guest" : "guests"}
                {guests.infants > 0 && `, ${guests.infants} infant`}
              </span>
            </div>
            <ChevronDown className="w-4 h-4 text-neutral-600" />
          </div>

          {guestOpen && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-neutral-300 rounded-xl p-4 shadow-xl z-30">
              {/* Adults */}
              <div className="flex items-center justify-between py-2 border-b border-neutral-100">
                <div>
                  <p className="text-sm font-semibold text-neutral-900">Adults</p>
                  <p className="text-xs text-neutral-500">Age 13+</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    disabled={guests.adults <= 1}
                    onClick={() => handleGuestChange("adults", -1)}
                    className="w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center disabled:opacity-30"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-sm font-medium w-4 text-center">
                    {guests.adults}
                  </span>
                  <button
                    onClick={() => handleGuestChange("adults", 1)}
                    className="w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Children */}
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="text-sm font-semibold text-neutral-900">Children</p>
                  <p className="text-xs text-neutral-500">Ages 2–12</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    disabled={guests.children <= 0}
                    onClick={() => handleGuestChange("children", -1)}
                    className="w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center disabled:opacity-30"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-sm font-medium w-4 text-center">
                    {guests.children}
                  </span>
                  <button
                    onClick={() => handleGuestChange("children", 1)}
                    className="w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Reserve Button */}
      <button
        onClick={() =>
          showToast(
            `Reservation request sent for ${nights} nights (₹${grandTotal.toLocaleString(
              "en-IN"
            )})`
          )
        }
        className="w-full py-3.5 bg-rose-500 hover:bg-rose-600 text-white font-semibold rounded-xl text-base shadow-md transition-colors"
      >
        Reserve
      </button>

      <p className="text-center text-xs text-neutral-500 mt-3">
        You won&apos;t be charged yet
      </p>

      {/* Price Breakdown */}
      <div className="mt-4 pt-4 border-t border-neutral-200 flex flex-col gap-3 text-sm text-neutral-700">
        <div className="flex justify-between">
          <span className="underline">
            ₹{Math.round(basePrice).toLocaleString("en-IN")} x {nights} nights
          </span>
          <span>₹{nightsTotal.toLocaleString("en-IN")}</span>
        </div>
        <div className="flex justify-between">
          <span className="underline">Cleaning fee</span>
          <span>₹{listingData.cleaningFee.toLocaleString("en-IN")}</span>
        </div>
        <div className="flex justify-between">
          <span className="underline">Airbnb service fee</span>
          <span>₹{listingData.serviceFee.toLocaleString("en-IN")}</span>
        </div>
        <hr className="my-1 border-neutral-200" />
        <div className="flex justify-between font-bold text-base text-neutral-900 pt-1">
          <span>Total before taxes</span>
          <span>₹{grandTotal.toLocaleString("en-IN")}</span>
        </div>
      </div>
    </div>
  );
}
