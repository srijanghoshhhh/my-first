// components/Hero.tsx
"use client";
import { Search, MoveRight } from "lucide-react";
import { useState, useEffect } from "react";

export default function Hero() {
  const [widths, setWidths] = useState<number[]>([0, 0, 0, 0]);

  useEffect(() => {
    setWidths([
      Math.random() * 100,
      Math.random() * 100,
      Math.random() * 100,
      Math.random() * 100,
    ]);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        className="absolute z-0 w-auto min-w-full min-h-full max-w-none opacity-60 object-cover"
      >
        <source src="/videos/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* HUD Overlay Graphics */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {/* Top-Left HUD Corner */}
        <div className="absolute top-20 left-10 w-32 h-32 border-l-2 border-t-2 border-cyan-400/50" />

        {/* Face Scan Frame (Center Left) */}
        <div className="absolute top-1/4 left-1/4 w-64 h-80 border-2 border-cyan-400/30 rounded-lg flex flex-col justify-between p-2">
          <span className="text-[10px] text-cyan-400 font-mono">AF-S OFF</span>
          <div className="w-full h-[1px] bg-cyan-400/50 animate-pulse shadow-[0_0_15px_cyan]" />
        </div>

        {/* Data Bars (Right Side) */}
        <div className="absolute right-10 top-1/2 -translate-y-1/2 space-y-4">
          {widths.map((width, i) => (
            <div key={i} className="w-48 h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-cyan-400/40 transition-all duration-1000 ease-out"
                style={{ width: `${width}%` }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 text-center px-6 max-w-5xl">
        <p className="text-white/80 uppercase tracking-widest mb-4 font-semibold">
          Build Your Custom Enterprise Solutions
        </p>
        <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight uppercase">
          Custom Expert Systems <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
            For Unmatched Business Growth
          </span>
        </h1>
      </div>
    </section>
  );
}