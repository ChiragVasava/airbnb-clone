"use client";

import React from "react";
import Image from "next/image";
import { Check, Shield, GraduationCap, PartyPopper } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function MeetHostSection() {
  const { showToast } = useApp();

  const coHosts = [
    { name: "Sharath", avatar: "/assets/imgi_26_co1-bZEqobfM.jpg" },
    { name: "Aman Dev Pahwa", avatar: "/assets/imgi_27_default.jpg" },
    { name: "Maria Karen Priyanka", avatar: "/assets/imgi_28_co3-gtb2OWzN.jpg" },
    { name: "Simran", avatar: "/assets/imgi_29_default.jpg" },
    { name: "Pallavi", avatar: "/assets/imgi_23_rev2-BvcI4fYl.jpg" },
    { name: "Sanyukta", avatar: "/assets/imgi_25_default.jpg" },
    { name: "Shruti", avatar: "", initial: "S", bg: "bg-pink-100 text-pink-900" },
    { name: "Amisha", avatar: "", initial: "A", bg: "bg-blue-100 text-blue-900" },
  ];

  return (
    <div className="py-8 border-b border-neutral-200">
      <h3 className="text-xl font-semibold text-neutral-900 mb-6">
        Meet your host
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        {/* Left White Host Card (Matching Screenshot 023310) */}
        <div className="md:col-span-5 flex flex-col gap-6">
          <div className="p-6 border border-neutral-200 rounded-3xl bg-white shadow-md flex items-center justify-between gap-4">
            <div className="flex flex-col items-center text-center">
              <div className="relative w-24 h-24 rounded-full overflow-hidden mb-2">
                <Image
                  src="/assets/host.jpeg"
                  alt="Mirashya Homes"
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-0 right-0 p-1 bg-[#E51E54] text-white rounded-full">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
              </div>
              <h4 className="text-2xl font-bold text-neutral-900 leading-tight">
                Mirashya<br />Homes
              </h4>
              <span className="text-xs text-neutral-500 font-medium mt-1">Host</span>
            </div>

            {/* Vertical Divider & Stats */}
            <div className="h-32 w-[1px] bg-neutral-200" />

            <div className="flex flex-col gap-4 text-left justify-center">
              <div>
                <span className="text-xl font-bold text-neutral-900 block">1,463</span>
                <span className="text-xs text-neutral-500 font-medium">Reviews</span>
              </div>
              <div>
                <span className="text-xl font-bold text-neutral-900 block">4.68★</span>
                <span className="text-xs text-neutral-500 font-medium">Rating</span>
              </div>
              <div>
                <span className="text-xl font-bold text-neutral-900 block">2</span>
                <span className="text-xs text-neutral-500 font-medium">Years hosting</span>
              </div>
            </div>
          </div>

          {/* Sub Facts */}
          <div className="flex flex-col gap-3 text-sm text-neutral-800 font-medium pl-2">
            <div className="flex items-center gap-3">
              <PartyPopper className="w-5 h-5 text-neutral-700 shrink-0" />
              <span>Born in the 80s</span>
            </div>
            <div className="flex items-center gap-3">
              <GraduationCap className="w-5 h-5 text-neutral-700 shrink-0" />
              <span>Where I went to school: NICMAR GOA</span>
            </div>
          </div>
        </div>

        {/* Right Details Column */}
        <div className="md:col-span-7 flex flex-col gap-6">
          {/* Co-Hosts List */}
          <div>
            <h4 className="text-base font-bold text-neutral-900 mb-3">Co-Hosts</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-3 gap-x-4">
              {coHosts.map((co, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  {co.avatar ? (
                    <div className="relative w-8 h-8 rounded-full overflow-hidden shrink-0 border border-neutral-200">
                      <Image src={co.avatar} alt={co.name} fill className="object-cover" />
                    </div>
                  ) : (
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${co.bg}`}>
                      {co.initial}
                    </div>
                  )}
                  <span className="text-sm font-medium text-neutral-800 truncate">
                    {co.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Host Details Text */}
          <div className="flex flex-col gap-1 text-sm text-neutral-800 font-medium">
            <h4 className="text-base font-bold text-neutral-900">Host details</h4>
            <p>Response rate: 100%</p>
            <p>Responds within an hour</p>
          </div>

          {/* Message Host Button */}
          <button
            onClick={() => showToast("Message sent to host!")}
            className="w-fit px-6 py-3 bg-neutral-100 hover:bg-neutral-200 text-neutral-900 font-semibold text-sm rounded-xl transition-colors"
          >
            Message host
          </button>

          {/* Payment Safety Disclaimer */}
          <div className="flex items-center gap-3 pt-2 text-xs text-neutral-500 leading-relaxed">
            <Shield className="w-5 h-5 text-neutral-400 shrink-0" />
            <span>To help protect your payment, always use Airbnb to send money and communicate with hosts.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
