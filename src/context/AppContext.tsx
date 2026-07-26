"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from "react";

interface GuestCounts {
  adults: number;
  children: number;
  infants: number;
  pets: number;
}

interface ToastMessage {
  id: number;
  text: string;
}

interface AppContextType {
  checkIn: string;
  setCheckIn: (val: string) => void;
  checkOut: string;
  setCheckOut: (val: string) => void;
  guests: GuestCounts;
  setGuests: React.Dispatch<React.SetStateAction<GuestCounts>>;
  guestOpen: boolean;
  setGuestOpen: (val: boolean) => void;
  tourOpen: boolean;
  setTourOpen: (val: boolean) => void;
  tourIndex: number;
  setTourIndex: (val: number) => void;
  lightboxOpen: boolean;
  setLightboxOpen: (val: boolean) => void;
  lightboxIndex: number;
  setLightboxIndex: (val: number) => void;
  shareModalOpen: boolean;
  setShareModalOpen: (val: boolean) => void;
  openPhotoTour: (index?: number) => void;
  closePhotoTour: () => void;
  openLightbox: (index: number) => void;
  closeLightbox: () => void;
  isSaved: boolean;
  toggleSaved: () => void;
  toasts: ToastMessage[];
  showToast: (msg: string) => void;
  amenitiesModalOpen: boolean;
  setAmenitiesModalOpen: (val: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

let toastIdCounter = 0;

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [checkIn, setCheckIn] = useState<string>("2026-08-10");
  const [checkOut, setCheckOut] = useState<string>("2026-08-15");
  const [guests, setGuests] = useState<GuestCounts>({
    adults: 2,
    children: 0,
    infants: 0,
    pets: 0,
  });
  const [guestOpen, setGuestOpen] = useState<boolean>(false);
  const [tourOpen, setTourOpen] = useState<boolean>(false);
  const [tourIndex, setTourIndex] = useState<number>(0);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [lightboxIndex, setLightboxIndex] = useState<number>(0);
  const [shareModalOpen, setShareModalOpen] = useState<boolean>(false);
  const [amenitiesModalOpen, setAmenitiesModalOpen] = useState<boolean>(false);
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync isSaved with localStorage after mount (avoids SSR hydration mismatch)
  useEffect(() => {
    const saved = localStorage.getItem("saved_listing_mirashya") === "true";
    setTimeout(() => setIsSaved(saved), 0);
  }, []);

  const showToast = useCallback((text: string) => {
    const id = ++toastIdCounter;
    setToasts((prev) => [...prev, { id, text }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const openPhotoTour = useCallback((index: number = 0) => {
    setTourIndex(index);
    setTourOpen(true);
  }, []);

  const closePhotoTour = useCallback(() => {
    setTourOpen(false);
  }, []);

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
  }, []);

  const toggleSaved = useCallback(() => {
    setIsSaved((prev) => {
      const next = !prev;
      if (typeof window !== "undefined") {
        localStorage.setItem("saved_listing_mirashya", String(next));
      }
      showToast(next ? "Saved to your Wishlist!" : "Removed from your Wishlist");
      return next;
    });
  }, [showToast]);

  return (
    <AppContext.Provider
      value={{
        checkIn,
        setCheckIn,
        checkOut,
        setCheckOut,
        guests,
        setGuests,
        guestOpen,
        setGuestOpen,
        tourOpen,
        setTourOpen,
        tourIndex,
        setTourIndex,
        lightboxOpen,
        setLightboxOpen,
        lightboxIndex,
        setLightboxIndex,
        shareModalOpen,
        setShareModalOpen,
        openPhotoTour,
        closePhotoTour,
        openLightbox,
        closeLightbox,
        isSaved,
        toggleSaved,
        toasts,
        showToast,
        amenitiesModalOpen,
        setAmenitiesModalOpen,
      }}
    >
      {children}
      {/* Toast Notification Container */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="bg-neutral-900 text-white px-6 py-3 rounded-full shadow-2xl text-sm font-medium"
            style={{
              animation: "slideUpFadeIn 0.3s ease-out forwards",
            }}
          >
            {toast.text}
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
