"use client";

import React from "react";
import Image from "next/image";

export default function WhereYouSleep() {
  return (
    <div className="py-8 border-b border-neutral-200">
      <h3 className="text-xl font-bold text-neutral-900 mb-6">
        Where you&apos;ll sleep
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
        {/* Bedroom Card */}
        <div className="flex flex-col gap-3">
          <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-100 shadow-sm">
            <Image
              src="/assets/File05.jpeg"
              alt="Bedroom"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h4 className="text-base font-bold text-neutral-900">Bedroom</h4>
            <p className="text-sm text-neutral-600 font-normal mt-0.5">1 double bed</p>
          </div>
        </div>

        {/* Living room Card */}
        <div className="flex flex-col gap-3">
          <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-100 shadow-sm">
            <Image
              src="/assets/File02.jpeg"
              alt="Living room"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h4 className="text-base font-bold text-neutral-900">Living room</h4>
            <p className="text-sm text-neutral-600 font-normal mt-0.5">1 sofa</p>
          </div>
        </div>
      </div>
    </div>
  );
}
