"use client";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);

    // Live race clock
    const tick = () => {
      const now = new Date();
      const h = String(now.getHours()).padStart(2, "0");
      const m = String(now.getMinutes()).padStart(2, "0");
      const s = String(now.getSeconds()).padStart(2, "0");
      setTime(`${h}:${m}:${s}`);
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(interval);
    };
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#E8002D]/20"
          : "bg-transparent"
      }`}
    >
      {/* Top status bar */}
      <div className="border-b border-white/5 px-8 py-1 flex justify-between items-center text-[10px] tracking-[0.2em] text-[#888] font-body uppercase">
        <span className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E8002D] animate-pulse inline-block" />
          LIVE — SEASON 2025
        </span>
        <span className="font-mono">{time} UTC</span>
        <span>DRS ENABLED</span>
      </div>

      {/* Main nav */}
      <div className="px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="relative w-8 h-8">
            <div className="absolute inset-0 bg-[#E8002D] skew-x-[-12deg]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span
                className="text-white font-display font-black text-sm z-10 relative"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                A
              </span>
            </div>
          </div>
          <span
            className="text-white font-black text-xl tracking-[0.15em] uppercase"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            APEX
          </span>
        </div>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-8">
          {["Racing", "Teams", "Telemetry", "Schedule", "Standings"].map(
            (item) => (
              <a
                key={item}
                href="#"
                className="race-link text-[#888] hover:text-white text-xs tracking-[0.15em] uppercase transition-colors duration-200"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                {item}
              </a>
            )
          )}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-4">
          <a
            href="#"
            className="text-[#888] hover:text-white text-xs tracking-[0.1em] transition-colors"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            LOG IN
          </a>
          <a
            href="#"
            className="drs-button bg-[#E8002D] text-white text-xs tracking-[0.15em] uppercase px-5 py-2.5 font-semibold hover:bg-[#FF1801] transition-colors"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            GET STARTED
          </a>
        </div>
      </div>
    </nav>
  );
}
