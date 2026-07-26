"use client";

import React, { useState } from "react";
import { Globe } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function Footer() {
  const { showToast } = useApp();
  const [activeTab, setActiveTab] = useState("Popular");

  const categories = [
    "Popular",
    "Arts & culture",
    "Outdoors",
    "Mountains",
    "Beaches",
    "Unique stays",
    "Categories",
    "Things to do",
  ];

  const popularLinks = [
    { title: "Canmore", desc: "Holiday rentals" },
    { title: "Benalmádena", desc: "Flat rentals" },
    { title: "Marbella", desc: "Villa rentals" },
    { title: "Mijas", desc: "House rentals" },
    { title: "Prescott", desc: "Cabin rentals" },
    { title: "Scottsdale", desc: "Rental units" },
    { title: "Tucson", desc: "Flat rentals" },
    { title: "Jasper", desc: "Cabin rentals" },
    { title: "Mountain View", desc: "Flat rentals" },
    { title: "Devonport", desc: "Cottage rentals" },
    { title: "Mallacoota", desc: "Pet-friendly rentals" },
    { title: "Ibiza", desc: "Holiday rentals" },
  ];

  return (
    <footer className="bg-neutral-100 border-t border-neutral-200 text-neutral-800 text-sm">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-12">
        {/* Section 1: Inspiration for future getaways */}
        <div className="pb-10 border-b border-neutral-300">
          <h3 className="text-xl font-semibold text-neutral-900 mb-4">
            Inspiration for future getaways
          </h3>

          {/* Category Tabs Header */}
          <div className="flex items-center gap-6 border-b border-neutral-300 overflow-x-auto no-scrollbar mb-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`py-3 font-semibold text-sm whitespace-nowrap border-b-2 transition-colors ${
                  activeTab === cat
                    ? "border-neutral-900 text-neutral-900"
                    : "border-transparent text-neutral-600 hover:text-neutral-900"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Destination Links Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-y-4 gap-x-6">
            {popularLinks.map((item, idx) => (
              <div key={idx} className="flex flex-col cursor-pointer group" onClick={() => showToast(`Selected ${item.title}`)}>
                <span className="font-semibold text-neutral-900 text-xs group-hover:underline">
                  {item.title}
                </span>
                <span className="text-neutral-500 text-[11px] mt-0.5">
                  {item.desc}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: 3-Column Navigation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-10 border-b border-neutral-300">
          {/* Column 1: Support */}
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-neutral-900 text-sm mb-1">Support</h4>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast("Help Centre"); }} className="hover:underline text-xs text-neutral-700">Help Centre</a>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast("AirCover"); }} className="hover:underline text-xs text-neutral-700">AirCover</a>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast("Anti-discrimination"); }} className="hover:underline text-xs text-neutral-700">Anti-discrimination</a>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast("Disability support"); }} className="hover:underline text-xs text-neutral-700">Disability support</a>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast("Cancellation options"); }} className="hover:underline text-xs text-neutral-700">Cancellation options</a>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast("Report neighbourhood concern"); }} className="hover:underline text-xs text-neutral-700">Report neighbourhood concern</a>
          </div>

          {/* Column 2: Hosting */}
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-neutral-900 text-sm mb-1">Hosting</h4>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast("Airbnb your home"); }} className="hover:underline text-xs text-neutral-700">Airbnb your home</a>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast("AirCover for Hosts"); }} className="hover:underline text-xs text-neutral-700">AirCover for Hosts</a>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast("Hosting resources"); }} className="hover:underline text-xs text-neutral-700">Hosting resources</a>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast("Community forum"); }} className="hover:underline text-xs text-neutral-700">Community forum</a>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast("Hosting responsibly"); }} className="hover:underline text-xs text-neutral-700">Hosting responsibly</a>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast("Join a free Hosting class"); }} className="hover:underline text-xs text-neutral-700">Join a free Hosting class</a>
          </div>

          {/* Column 3: Airbnb */}
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-neutral-900 text-sm mb-1">Airbnb</h4>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast("Newsroom"); }} className="hover:underline text-xs text-neutral-700">Newsroom</a>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast("New features"); }} className="hover:underline text-xs text-neutral-700">New features</a>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast("Careers"); }} className="hover:underline text-xs text-neutral-700">Careers</a>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast("Investors"); }} className="hover:underline text-xs text-neutral-700">Investors</a>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast("Airbnb.org emergency stays"); }} className="hover:underline text-xs text-neutral-700">Airbnb.org emergency stays</a>
          </div>
        </div>

        {/* Section 3: Bottom Legal & Social Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-6 text-xs text-neutral-700">
          {/* Left Copyright & Links */}
          <div className="flex flex-wrap items-center gap-2">
            <span>© 2026 Airbnb, Inc.</span>
            <span>·</span>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast("Privacy"); }} className="hover:underline">Privacy</a>
            <span>·</span>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast("Terms"); }} className="hover:underline">Terms</a>
            <span>·</span>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast("Sitemap"); }} className="hover:underline">Sitemap</a>
            <span>·</span>
            <a href="#" onClick={(e) => { e.preventDefault(); showToast("Company details"); }} className="hover:underline">Company details</a>
          </div>

          {/* Right Language, Currency & Social */}
          <div className="flex items-center gap-6 font-semibold text-neutral-900">
            <button onClick={() => showToast("Language selector opened")} className="flex items-center gap-2 hover:underline">
              <Globe className="w-4 h-4 text-neutral-800" />
              <span>English (IN)</span>
            </button>
            <button onClick={() => showToast("Currency selector opened")} className="hover:underline">
              ₹ INR
            </button>
            <div className="flex items-center gap-4 text-neutral-800">
              {/* Facebook */}
              <a href="#" aria-label="Facebook" onClick={(e) => { e.preventDefault(); showToast("Facebook link"); }}>
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              {/* X / Twitter */}
              <a href="#" aria-label="Twitter" onClick={(e) => { e.preventDefault(); showToast("Twitter link"); }}>
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              {/* Instagram */}
              <a href="#" aria-label="Instagram" onClick={(e) => { e.preventDefault(); showToast("Instagram link"); }}>
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
