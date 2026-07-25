"use client";

import React from "react";
import Image from "next/image";

export default function WhereYouSleep() {
  return (
    <div className="py-8 border-b border-neutral-200">
      <h3 className="text-xl font-semibold text-neutral-900 mb-6">
        Where you&apos;ll sleep
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
        <div className="p-4 border border-neutral-300 rounded-2xl flex flex-col gap-3 hover:shadow-sm transition-shadow">
          <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-neutral-100">
            <Image
              src="/assets/File05.jpeg"
              alt="Bedroom"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h4 className="text-base font-semibold text-neutral-900">Bedroom</h4>
            <p className="text-sm text-neutral-500">1 double bed</p>
          </div>
        </div>

        <div className="p-4 border border-neutral-300 rounded-2xl flex flex-col gap-3 hover:shadow-sm transition-shadow">
          <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-neutral-100">
            <Image
              src="/assets/File02.jpeg"
              alt="Living room"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h4 className="text-base font-semibold text-neutral-900">Living room</h4>
            <p className="text-sm text-neutral-500">1 sofa</p>
          </div>
        </div>
      </div>
    </div>
  );
}
