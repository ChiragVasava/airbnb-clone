"use client";

import React from "react";
import { CalendarX, Key, Shield } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function ThingsToKnow() {
  const { showToast } = useApp();

  return (
    <div className="py-8 border-b border-neutral-200">
      <h3 className="text-xl font-semibold text-neutral-900 mb-6">
        Things to know
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Column 1: Cancellation policy */}
        <div className="flex flex-col gap-2">
          <CalendarX className="w-6 h-6 text-neutral-800 mb-1" />
          <h4 className="text-base font-bold text-neutral-900">
            Cancellation policy
          </h4>
          <p className="text-sm text-neutral-600 leading-relaxed font-normal">
            Free cancellation before 17 October. Cancel before check-in on 18 October for a partial refund.
          </p>
          <p className="text-sm text-neutral-600 leading-relaxed font-normal">
            Review this host&apos;s full policy for details.
          </p>
          <button
            onClick={() => showToast("Cancellation policy details")}
            className="text-sm font-bold underline text-neutral-900 hover:text-black w-fit mt-1"
          >
            Learn more
          </button>
        </div>

        {/* Column 2: House rules */}
        <div className="flex flex-col gap-2">
          <Key className="w-6 h-6 text-neutral-800 mb-1" />
          <h4 className="text-base font-bold text-neutral-900">
            House rules
          </h4>
          <p className="text-sm text-neutral-600">Check-in after 2:00 pm</p>
          <p className="text-sm text-neutral-600">Checkout before 11:00 am</p>
          <p className="text-sm text-neutral-600">3 guests maximum</p>
          <button
            onClick={() => showToast("House rules details")}
            className="text-sm font-bold underline text-neutral-900 hover:text-black w-fit mt-1"
          >
            Learn more
          </button>
        </div>

        {/* Column 3: Safety & property */}
        <div className="flex flex-col gap-2">
          <Shield className="w-6 h-6 text-neutral-800 mb-1" />
          <h4 className="text-base font-bold text-neutral-900">
            Safety &amp; property
          </h4>
          <p className="text-sm text-neutral-600">Carbon monoxide alarm not reported</p>
          <p className="text-sm text-neutral-600">Smoke alarm not reported</p>
          <p className="text-sm text-neutral-600">Exterior security cameras on property</p>
          <button
            onClick={() => showToast("Safety details")}
            className="text-sm font-bold underline text-neutral-900 hover:text-black w-fit mt-1"
          >
            Learn more
          </button>
        </div>
      </div>
    </div>
  );
}
