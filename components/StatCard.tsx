"use client";
import { useState } from "react";
import { motion } from "framer-motion";

interface Props {
  number: string;
  label: string;
  frontText: string;
  backText: string;
  icon: React.ReactNode;
}

export default function StatCard({ number, label, frontText, backText, icon }: Props) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="h-[320px] w-full cursor-pointer"
      style={{ perspective: 1200 }}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          transformStyle: "preserve-3d",
          backgroundColor: isFlipped ? "#2563eb" : "#ffffff", 
          borderRadius: "0.75rem",
        }}
      >
        {/* FRONT SIDE */}
        <div
          style={{ backfaceVisibility: "hidden" }}
          className="absolute inset-0 rounded-xl shadow-lg p-8 flex flex-col justify-between border border-gray-100 bg-white"
        >
          <div>
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 mb-4">
              {icon}
            </div>
            <h3 className="text-3xl font-bold text-gray-900">{number}</h3>
            <p className="font-semibold text-gray-700">{label}</p>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed">{frontText}</p>
        </div>

        {/* BACK SIDE - BLUE */}
        <div
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
          className="absolute inset-0 rounded-xl bg-blue-600 p-8 flex flex-col justify-center items-center text-center text-white"
        >
          <p className="text-white text-md font-medium leading-relaxed">
            {backText}
          </p>
        </div>
      </motion.div>
    </div>
  );
}