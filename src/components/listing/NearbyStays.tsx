"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function NearbyStays() {
  const [page, setPage] = useState(1);
  const { showToast } = useApp();

  const page1Stays = [
    {
      id: "p1-1",
      title: "Beautiful Studio with a view to die for",
      price: "₹23,600",
      rating: "4.91",
      image: "/assets/imgi_30_s1-BNZghcZ7.jpg",
    },
    {
      id: "p1-2",
      title: "NAQAB - 1bhk with private pool",
      price: "₹42,218",
      rating: "4.95",
      image: "/assets/imgi_31_s2-BDBpwHIy.jpg",
    },
    {
      id: "p1-3",
      title: "Greentique Luxury Flat with plunge pool, Calangute",
      price: "₹44,506",
      rating: "4.94",
      image: "/assets/imgi_32_s3-Dd5n_mRG.jpg",
    },
    {
      id: "p1-4",
      title: "The Tropical Studio | 5 mins to Beach",
      price: "₹22,824",
      rating: "4.96",
      image: "/assets/imgi_33_s4-NDZ1Kx4a.jpg",
    },
    {
      id: "p1-5",
      title: "Luxury Casa Bella 1BHK with plunge pool, Calangute",
      price: "₹39,942",
      rating: "4.95",
      image: "/assets/imgi_34_s5-BJ29KMSy.jpg",
    },
  ];

  const page2Stays = [
    {
      id: "p2-1",
      title: "The Tropical Studio | 5 mins to Beach",
      price: "₹22,824",
      rating: "4.96",
      image: "/assets/imgi_33_s4-NDZ1Kx4a.jpg",
    },
    {
      id: "p2-2",
      title: "Luxury Casa Bella 1BHK with plunge pool, Calangute",
      price: "₹39,942",
      rating: "4.95",
      image: "/assets/imgi_34_s5-BJ29KMSy.jpg",
    },
    {
      id: "p2-3",
      title: "Kanso by Earthen Window | Jacuzzi | Terrace | Pool",
      price: "₹45,648",
      rating: "5.0",
      image: "/assets/imgi_8_a9831aeb-f441-44f5-a38f-4cf54e3f0fcf-vZ6fKh2f.jpg",
    },
    {
      id: "p2-4",
      title: "Luxury Apt | Private Pool | 6 Mins from Beach",
      price: "₹48,786",
      rating: "4.93",
      image: "/assets/imgi_31_s2-BDBpwHIy.jpg",
    },
    {
      id: "p2-5",
      title: "Serendipity Cottage - Calm Stay in Calangute-Baga.",
      price: "₹22,824",
      rating: "4.92",
      image: "/assets/imgi_33_s4-NDZ1Kx4a.jpg",
    },
  ];

  const currentStays = page === 1 ? page1Stays : page2Stays;

  return (
    <div className="py-8">
      {/* Header & Pagination Controls */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-neutral-900">
          More stays nearby
        </h3>

        <div className="flex items-center gap-4 text-xs font-semibold text-neutral-800">
          <span>{page} / 2</span>
          <div className="flex items-center gap-2">
            <button
              disabled={page === 1}
              onClick={() => setPage(1)}
              className="p-2 rounded-full border border-neutral-300 hover:bg-neutral-100 disabled:opacity-30 transition-colors"
            >
              <ChevronLeft className="w-4 h-4 text-neutral-700" />
            </button>
            <button
              disabled={page === 2}
              onClick={() => setPage(2)}
              className="p-2 rounded-full border border-neutral-300 hover:bg-neutral-100 disabled:opacity-30 transition-colors"
            >
              <ChevronRight className="w-4 h-4 text-neutral-700" />
            </button>
          </div>
        </div>
      </div>

      {/* Grid of 5 Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {currentStays.map((stay) => (
          <div
            key={stay.id}
            onClick={() => showToast(`Opened ${stay.title}`)}
            className="flex flex-col gap-2 cursor-pointer group"
          >
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-100 shadow-sm">
              <Image
                src={stay.image}
                alt={stay.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div>
              <h4 className="text-sm font-bold text-neutral-900 line-clamp-2 leading-tight">
                {stay.title}
              </h4>
              <div className="flex items-center gap-1 text-sm text-neutral-900 font-normal mt-1">
                <span>{stay.price}</span>
                <span>★</span>
                <span>{stay.rating}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
