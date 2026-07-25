"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Star, ShieldCheck, MessageSquare, GraduationCap, Calendar } from "lucide-react";
import { listingData } from "@/lib/mockData";
import { useApp } from "@/context/AppContext";

export default function MeetHostSection() {
  const [activeTab, setActiveTab] = useState<"photos" | "amenities" | "reviews" | "location">("photos");
  const { showToast } = useApp();

  return (
    <div className="py-8 border-b border-neutral-200">
      <h3 className="text-xl font-semibold text-neutral-900 mb-6">
        Meet your host
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left Large Host Card */}
        <div className="md:col-span-6 p-6 border border-neutral-200 rounded-3xl bg-white shadow-sm flex flex-col gap-6">
          <div className="flex items-center gap-6">
            <div className="relative shrink-0">
              <Image
                src={listingData.host.avatar}
                alt={listingData.host.name}
                width={80}
                height={80}
                className="rounded-full object-cover border border-neutral-200"
              />
              <div className="absolute -bottom-1 -right-1 bg-rose-500 text-white p-1 rounded-full">
                <ShieldCheck className="w-4 h-4" />
              </div>
            </div>

            <div>
              <h4 className="text-2xl font-bold text-neutral-900">
                {listingData.host.name}
              </h4>
              <p className="text-sm text-neutral-500 font-medium mt-0.5">
                Superhost
              </p>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-2 border-y border-neutral-200 py-4 text-center">
            <div>
              <span className="text-lg font-bold text-neutral-900 block">
                {listingData.host.reviewsCount}
              </span>
              <span className="text-xs text-neutral-500 font-medium">Reviews</span>
            </div>
            <div>
              <div className="flex items-center justify-center gap-0.5 text-lg font-bold text-neutral-900">
                <span>{listingData.host.rating}</span>
                <Star className="w-4 h-4 fill-neutral-900 text-neutral-900" />
              </div>
              <span className="text-xs text-neutral-500 font-medium">Rating</span>
            </div>
            <div>
              <span className="text-lg font-bold text-neutral-900 block">
                {listingData.host.yearsHosting}
              </span>
              <span className="text-xs text-neutral-500 font-medium">
                Years hosting
              </span>
            </div>
          </div>

          {/* Host Tabs Preview */}
          <div className="flex items-center justify-between border-b border-neutral-200 text-xs font-semibold text-neutral-500 pb-2">
            {(["photos", "amenities", "reviews", "location"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`capitalize transition-colors ${
                  activeTab === tab
                    ? "text-neutral-900 border-b-2 border-neutral-900 pb-2 font-bold"
                    : "hover:text-neutral-900"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Bio Facts */}
          <div className="flex flex-col gap-3 text-sm text-neutral-700">
            <div className="flex items-center gap-3">
              <Calendar className="w-4 h-4 text-neutral-500 shrink-0" />
              <span>Born in the 80s</span>
            </div>
            <div className="flex items-center gap-3">
              <GraduationCap className="w-4 h-4 text-neutral-500 shrink-0" />
              <span>Where I went to school: NICMAR GOA</span>
            </div>
          </div>
        </div>

        {/* Right Host Details & Co-Hosts */}
        <div className="md:col-span-6 flex flex-col gap-6">
          {/* Co-Hosts */}
          <div>
            <h4 className="text-sm font-semibold text-neutral-900 mb-3">
              Co-Hosts
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {listingData.host.coHosts?.map((co, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <Image
                    src={co.avatar}
                    alt={co.name}
                    width={28}
                    height={28}
                    className="rounded-full object-cover border border-neutral-200 shrink-0"
                  />
                  <span className="text-xs font-medium text-neutral-800 truncate">
                    {co.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Host details */}
          <div className="flex flex-col gap-1 text-sm text-neutral-700">
            <h4 className="font-semibold text-neutral-900">Host details</h4>
            <p>Response rate: {listingData.host.responseRate}</p>
            <p>Responds {listingData.host.responseTime}</p>
          </div>

          <button
            onClick={() => showToast("Message sent to host!")}
            className="w-fit px-6 py-3 border border-neutral-900 rounded-xl text-sm font-semibold text-neutral-900 hover:bg-neutral-100 transition-colors flex items-center gap-2"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Message host</span>
          </button>

          {/* Safety Disclaimer */}
          <p className="text-xs text-neutral-500 leading-relaxed pt-4 border-t border-neutral-200">
            To help protect your payment, always use Airbnb to send money and communicate with hosts.
          </p>
        </div>
      </div>
    </div>
  );
}
