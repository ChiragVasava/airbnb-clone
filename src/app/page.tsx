"use client";

import React from "react";
import { AppProvider } from "@/context/AppContext";
import Header from "@/components/navbar/Header";
import TitleSection from "@/components/listing/TitleSection";
import HeroGallery from "@/components/listing/HeroGallery";
import GuestFavoriteBanner from "@/components/listing/GuestFavoriteBanner";
import HostSection from "@/components/listing/HostSection";
import AmenitiesSection from "@/components/listing/AmenitiesSection";
import ReviewsSection from "@/components/listing/ReviewsSection";
import StickyReserveCard from "@/components/listing/StickyReserveCard";
import PhotoTourModal from "@/components/modals/PhotoTourModal";
import ShareModal from "@/components/modals/ShareModal";

export default function Home() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-white text-neutral-900 font-sans antialiased selection:bg-rose-500 selection:text-white">
        {/* Top Navigation */}
        <Header />

        {/* Main Container */}
        <main className="max-w-[1280px] mx-auto px-6 lg:px-10 pb-16">
          {/* Title & Share/Save */}
          <TitleSection />

          {/* 5-Photo Hero Grid */}
          <HeroGallery />

          {/* Guest Favorite Banner */}
          <GuestFavoriteBanner />

          {/* Content Layout Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-6 relative">
            {/* Left Main Section */}
            <div className="lg:col-span-7">
              <HostSection />
              <AmenitiesSection />
              <ReviewsSection />
            </div>

            {/* Right Sticky Sidebar */}
            <div className="lg:col-span-5 relative">
              <StickyReserveCard />
            </div>
          </div>
        </main>

        {/* Modal Overlays */}
        <PhotoTourModal />
        <ShareModal />
      </div>
    </AppProvider>
  );
}
