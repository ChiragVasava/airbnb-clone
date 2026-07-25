"use client";

import React from "react";
import { Share, Heart } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { motion } from "framer-motion";

export default function TitleSection() {
  const { isSaved, toggleSaved, setShareModalOpen } = useApp();

  return (
    <div className="pt-6 pb-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl md:text-[26px] font-semibold text-neutral-900 leading-tight">
          Romantic Jacuzzi 1BHK Candolim | Mirashya UG10
        </h1>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShareModalOpen(true)}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-neutral-800 rounded-lg hover:bg-neutral-100 underline underline-offset-4 transition-colors"
          >
            <Share className="w-4 h-4" />
            <span>Share</span>
          </button>

          <button
            onClick={toggleSaved}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-neutral-800 rounded-lg hover:bg-neutral-100 underline underline-offset-4 transition-colors"
          >
            <motion.div whileTap={{ scale: 1.4 }}>
              <Heart
                className={`w-4 h-4 transition-colors ${
                  isSaved ? "fill-rose-500 text-rose-500" : "text-neutral-800"
                }`}
              />
            </motion.div>
            <span>{isSaved ? "Saved" : "Save"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
