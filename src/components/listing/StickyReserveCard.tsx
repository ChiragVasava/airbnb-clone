"use client";

import React from "react";
import Image from "next/image";
import { ChevronDown, Flag } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function StickyReserveCard() {
  const { showToast } = useApp();

  return (
    <div className="sticky top-28 flex flex-col gap-6 w-full max-w-[400px] ml-auto">
      {/* 10% Discount Banner (Matching Screenshot 022919) */}
      <div className="p-4 border border-neutral-200 rounded-2xl bg-white shadow-sm flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="relative w-7 h-7 shrink-0">
            <Image
              src="/assets/imgi_9_discount-p4UXoXgq.svg"
              alt="Discount tag"
              fill
              className="object-contain"
            />
          </div>
          <div className="text-sm font-medium text-neutral-800">
            Get 10% off your next stay.{" "}
            <button
              onClick={() => showToast("Terms & conditions applied")}
              className="font-bold underline text-neutral-900 block sm:inline"
            >
              Terms apply
            </button>
          </div>
        </div>

        <button
          onClick={() => showToast("10% discount claimed!")}
          className="px-4 py-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-900 font-semibold text-sm rounded-xl transition-colors shrink-0"
        >
          Claim
        </button>
      </div>

      {/* Main Reservation Card */}
      <div className="p-6 border border-neutral-300 rounded-3xl bg-white shadow-xl flex flex-col gap-5">
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-extrabold text-neutral-900 underline decoration-neutral-400">
            ₹28,499
          </span>
          <span className="text-sm font-normal text-neutral-600">for 5 nights</span>
        </div>

        {/* Check-in / Checkout / Guests Inputs Grid */}
        <div className="border border-neutral-400 rounded-xl overflow-hidden divide-y divide-neutral-400 bg-white">
          <div className="grid grid-cols-2 divide-x divide-neutral-400">
            <div className="p-3">
              <label className="text-[10px] font-extrabold tracking-wider uppercase text-neutral-900 block">
                CHECK-IN
              </label>
              <input
                type="text"
                readOnly
                value="10/18/2026"
                className="w-full text-sm font-medium text-neutral-800 bg-transparent outline-none cursor-pointer"
              />
            </div>
            <div className="p-3">
              <label className="text-[10px] font-extrabold tracking-wider uppercase text-neutral-900 block">
                CHECKOUT
              </label>
              <input
                type="text"
                readOnly
                value="10/23/2026"
                className="w-full text-sm font-medium text-neutral-800 bg-transparent outline-none cursor-pointer"
              />
            </div>
          </div>

          <div
            onClick={() => showToast("Guest picker opened")}
            className="p-3 relative cursor-pointer flex items-center justify-between"
          >
            <div>
              <label className="text-[10px] font-extrabold tracking-wider uppercase text-neutral-900 block">
                GUESTS
              </label>
              <span className="text-sm font-medium text-neutral-800">
                2 guests
              </span>
            </div>
            <ChevronDown className="w-5 h-5 text-neutral-800" />
          </div>
        </div>

        {/* Free Cancellation Pill Box */}
        <div className="p-3 bg-neutral-100/80 rounded-xl text-center text-xs text-neutral-700 font-medium">
          Free cancellation before <span className="font-bold text-neutral-900">17 October</span>
        </div>

        {/* Reserve Button */}
        <button
          onClick={() => showToast("Reservation initiated!")}
          className="w-full py-3.5 bg-gradient-to-r from-[#E61E4D] via-[#E31C5F] to-[#D70466] hover:opacity-90 text-white font-semibold text-base rounded-full transition-all shadow-sm active:scale-[0.99]"
        >
          Reserve
        </button>

        <p className="text-center text-xs text-neutral-500 font-medium">
          You won&apos;t be charged yet
        </p>
      </div>

      {/* Report Listing Button */}
      <button
        onClick={() => showToast("Report submitted")}
        className="flex items-center justify-center gap-2 text-xs font-semibold text-neutral-500 hover:text-neutral-900 underline underline-offset-4 transition-colors"
      >
        <Flag className="w-4 h-4 fill-neutral-500 text-neutral-500" />
        <span>Report this listing</span>
      </button>
    </div>
  );
}
