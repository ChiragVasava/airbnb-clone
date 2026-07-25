"use client";

import React from "react";
import { X, Copy, Mail, MessageSquare, Send } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { listingData } from "@/lib/mockData";
import Image from "next/image";

export default function ShareModal() {
  const { shareModalOpen, setShareModalOpen, showToast } = useApp();

  if (!shareModalOpen) return null;

  const handleCopy = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      showToast("Link copied to clipboard!");
      setShareModalOpen(false);
    }
  };

  return (
    <div
      onClick={() => setShareModalOpen(false)}
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl animate-in zoom-in-95 duration-200"
      >
        <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
          <button
            onClick={() => setShareModalOpen(false)}
            className="p-2 rounded-full hover:bg-neutral-100 transition-colors"
          >
            <X className="w-5 h-5 text-neutral-800" />
          </button>
          <h3 className="font-semibold text-neutral-900">Share this place</h3>
          <div className="w-9" />
        </div>

        {/* Listing Card Preview */}
        <div className="flex items-center gap-4 py-4 border-b border-neutral-200">
          <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-neutral-100">
            <Image
              src={listingData.photos[0].src}
              alt={listingData.title}
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-neutral-900 line-clamp-2">
              {listingData.title}
            </h4>
            <p className="text-xs text-neutral-500 mt-1">
              {listingData.subtitle} · ★ {listingData.rating}
            </p>
          </div>
        </div>

        {/* Share Options Grid */}
        <div className="grid grid-cols-2 gap-3 py-4">
          <button
            onClick={handleCopy}
            className="flex items-center gap-3 p-3 border border-neutral-200 rounded-xl hover:bg-neutral-50 transition-colors text-sm font-medium text-neutral-800"
          >
            <Copy className="w-5 h-5 text-rose-500" />
            <span>Copy Link</span>
          </button>

          <button
            onClick={handleCopy}
            className="flex items-center gap-3 p-3 border border-neutral-200 rounded-xl hover:bg-neutral-50 transition-colors text-sm font-medium text-neutral-800"
          >
            <Mail className="w-5 h-5 text-blue-500" />
            <span>Email</span>
          </button>

          <button
            onClick={handleCopy}
            className="flex items-center gap-3 p-3 border border-neutral-200 rounded-xl hover:bg-neutral-50 transition-colors text-sm font-medium text-neutral-800"
          >
            <MessageSquare className="w-5 h-5 text-green-500" />
            <span>Messages</span>
          </button>

          <button
            onClick={handleCopy}
            className="flex items-center gap-3 p-3 border border-neutral-200 rounded-xl hover:bg-neutral-50 transition-colors text-sm font-medium text-neutral-800"
          >
            <Send className="w-5 h-5 text-blue-600" />
            <span>Social</span>
          </button>
        </div>
      </div>
    </div>
  );
}
