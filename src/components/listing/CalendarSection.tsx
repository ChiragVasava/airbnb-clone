"use client";

import React from "react";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function CalendarSection() {
  const { setCheckIn, setCheckOut, showToast } = useApp();

  const daysOct = Array.from({ length: 31 }, (_, i) => i + 1);
  const daysNov = Array.from({ length: 30 }, (_, i) => i + 1);

  const handleClearDates = () => {
    setCheckIn("2026-10-18");
    setCheckOut("2026-10-23");
    showToast("Dates reset to default (18 Oct 2026 - 23 Oct 2026)");
  };

  return (
    <div className="py-8 border-b border-neutral-200">
      <h3 className="text-xl font-semibold text-neutral-900">
        5 nights in Candolim
      </h3>
      <p className="text-sm text-neutral-500 mt-1 mb-6">
        18 Oct 2026 - 23 Oct 2026
      </p>

      {/* Dual Month Calendar Display */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl select-none">
        {/* October 2026 */}
        <div>
          <div className="flex items-center justify-between font-semibold text-sm text-neutral-900 mb-4 px-2">
            <button className="p-1 rounded-full hover:bg-neutral-100">
              <ChevronLeft className="w-4 h-4 text-neutral-600" />
            </button>
            <span>October 2026</span>
            <div className="w-4" />
          </div>

          <div className="grid grid-cols-7 text-center text-xs font-semibold text-neutral-400 mb-2">
            <span>S</span>
            <span>M</span>
            <span>T</span>
            <span>W</span>
            <span>T</span>
            <span>F</span>
            <span>S</span>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium">
            <div className="col-span-4" />
            {daysOct.map((day) => {
              const isStartEnd = day === 18 || day === 23;
              const isInRange = day > 18 && day < 23;
              return (
                <button
                  key={day}
                  className={`w-9 h-9 mx-auto flex items-center justify-center transition-colors ${
                    isStartEnd
                      ? "bg-neutral-900 text-white font-bold rounded-full"
                      : isInRange
                      ? "bg-neutral-100 text-neutral-900 font-semibold rounded-none"
                      : "hover:bg-neutral-100 text-neutral-800 rounded-full"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>

        {/* November 2026 */}
        <div>
          <div className="flex items-center justify-between font-semibold text-sm text-neutral-900 mb-4 px-2">
            <div className="w-4" />
            <span>November 2026</span>
            <button className="p-1 rounded-full hover:bg-neutral-100">
              <ChevronRight className="w-4 h-4 text-neutral-600" />
            </button>
          </div>

          <div className="grid grid-cols-7 text-center text-xs font-semibold text-neutral-400 mb-2">
            <span>S</span>
            <span>M</span>
            <span>T</span>
            <span>W</span>
            <span>T</span>
            <span>F</span>
            <span>S</span>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium">
            {daysNov.map((day) => (
              <button
                key={day}
                className="w-9 h-9 mx-auto rounded-full flex items-center justify-center hover:bg-neutral-100 text-neutral-800"
              >
                {day}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-6 max-w-3xl">
        <CalendarIcon className="w-5 h-5 text-neutral-800" />
        <button
          onClick={handleClearDates}
          className="text-sm font-semibold underline text-neutral-900 hover:text-black"
        >
          Clear dates
        </button>
      </div>
    </div>
  );
}
