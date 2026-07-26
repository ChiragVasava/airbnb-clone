"use client";

import React from "react";
import { AppProvider } from "@/context/AppContext";
import Header from "@/components/navbar/Header";
import TitleSection from "@/components/listing/TitleSection";
import HeroGallery from "@/components/listing/HeroGallery";

import HostSection from "@/components/listing/HostSection";
import WhereYouSleep from "@/components/listing/WhereYouSleep";
import AmenitiesSection from "@/components/listing/AmenitiesSection";
import CalendarSection from "@/components/listing/CalendarSection";
import ReviewsSection from "@/components/listing/ReviewsSection";
import LocationMap from "@/components/listing/LocationMap";
import MeetHostSection from "@/components/listing/MeetHostSection";
import ThingsToKnow from "@/components/listing/ThingsToKnow";
import NearbyStays from "@/components/listing/NearbyStays";
import StickyReserveCard from "@/components/listing/StickyReserveCard";
import Footer from "@/components/footer/Footer";
import PhotoTourModal from "@/components/modals/PhotoTourModal";
import ShareModal from "@/components/modals/ShareModal";
import AmenitiesModal from "@/components/modals/AmenitiesModal";

export default function Home() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-white text-neutral-900 font-sans antialiased selection:bg-rose-500 selection:text-white">
        {/* Top Navigation */}
        <Header />

        {/* Main Page Container */}
        <main className="max-w-[1280px] mx-auto px-6 lg:px-10 pb-16">
          {/* Title & Share/Save */}
          <TitleSection />

          {/* 5-Photo Hero Grid */}
          <HeroGallery />


          {/* Main 2-Column Content Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-6 relative">
            {/* Left Main Section (7 cols) */}
            <div className="lg:col-span-7">
              <HostSection />
              <WhereYouSleep />
              <AmenitiesSection />
              <CalendarSection />
            </div>

            {/* Right Sticky Reservation Sidebar (5 cols) */}
            <div className="lg:col-span-5 relative">
              <StickyReserveCard />
            </div>
          </div>

          {/* Full-width Sections Below Main Grid */}
          <ReviewsSection />
          <LocationMap />
          <MeetHostSection />
          <ThingsToKnow />
          <NearbyStays />
        </main>

        {/* Footer */}
        <Footer />

        {/* Modal Overlays */}
        <PhotoTourModal />
        <ShareModal />
        <AmenitiesModal />
      </div>
    </AppProvider>
  );
}
