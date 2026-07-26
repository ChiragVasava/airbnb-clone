"use client";

import React from "react";
import { Share, Heart } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { motion } from "framer-motion";

export default function TitleSection() {
  const { isSaved, toggleSaved, showToast } = useApp();

  return (
    <div className="pt-6 pb-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl md:text-[26px] font-semibold text-neutral-900 leading-tight">
          Romantic Jacuzzi 1BHK Candolim | Mirashya UG10
        </h1>

        <div className="flex items-center gap-3">
          <button
            onClick={() => showToast("Share clicked")}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-neutral-800 rounded-lg hover:bg-neutral-100 underline underline-offset-4 transition-colors"
          >
            <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" className="w-4 h-4" stroke="currentColor" fill="none" strokeWidth="2px">
              <path d="m27 18v9c0 1.1046-.8954 2-2 2h-18c-1.10457 0-2-.8954-2-2v-9m11-15v21m-10-11 9.2929-9.29289c.3905-.39053 1.0237-.39053 1.4142 0l9.2929 9.29289" />
            </svg>
            <span>Share</span>
          </button>

          <button
            onClick={toggleSaved}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-neutral-800 rounded-lg hover:bg-neutral-100 underline underline-offset-4 transition-colors"
          >
            <motion.div whileTap={{ scale: 1.4 }}>
              <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" className={`w-4 h-4 ${isSaved ? "fill-rose-500 stroke-rose-500" : "fill-none stroke-neutral-800"}`} strokeWidth="2px">
                <path d="m15.9998 28.6668c7.1667-4.8847 14.3334-10.8844 14.3334-18.1088 0-1.84951-.6993-3.69794-2.0988-5.10877-1.3996-1.4098-3.2332-2.11573-5.0679-2.11573-1.8336 0-3.6683.70593-5.0668 2.11573l-2.0999 2.11677-2.0988-2.11677c-1.3995-1.4098-3.2332-2.11573-5.06783-2.11573-1.83364 0-3.66831.70593-5.06683 2.11573-1.39955 1.41083-2.09984 3.25926-2.09984 5.10877 0 7.2244 7.16667 13.2241 14.3333 18.1088z" />
              </svg>
            </motion.div>
            <span>{isSaved ? "Saved" : "Save"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
