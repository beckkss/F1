"use client";
import { useEffect, useRef } from "react";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bars = document.querySelectorAll(".rev-bar");
    setTimeout(() => {
      bars.forEach((bar) => bar.classList.add("animate"));
    }, 300);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden carbon-texture"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Red diagonal accent bar */}
      <div
        className="absolute top-0 right-0 w-[45%] h-full opacity-[0.04]"
        style={{
          background:
            "linear-gradient(135deg, transparent 30%, #E8002D 30%, #E8002D 31%, transparent 31%)",
        }}
      />

      {/* Sector number — large decorative */}
      <div
        className="absolute right-8 top-1/2 -translate-y-1/2 text-[20vw] font-black text-white/[0.02] select-none leading-none"
        style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
        aria-hidden
      >
        01
      </div>

      <div className="relative z-10 px-8 md:px-16 pt-40 pb-24">
        {/* Pre-title tag */}
        <div
          className="fade-up flex items-center gap-3 mb-8"
          style={{ transitionDelay: "0.1s" }}
        >
          <div className="w-6 h-px bg-[#E8002D]" />
          <span
            className="text-[#E8002D] text-[10px] tracking-[0.3em] uppercase"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            Formula 1 — Engineering at the Limit
          </span>
        </div>

        {/* Main headline */}
        <div
          className="fade-up"
          style={{ transitionDelay: "0.2s" }}
        >
          <h1
            className="glitch text-[clamp(4rem,12vw,11rem)] font-black leading-[0.9] uppercase text-white tracking-[-0.02em] mb-2"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            data-text="BUILT"
          >
            BUILT
          </h1>
          <h1
            className="text-[clamp(4rem,12vw,11rem)] font-black leading-[0.9] uppercase tracking-[-0.02em] mb-2"
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              WebkitTextStroke: "1px rgba(255,255,255,0.3)",
              color: "transparent",
            }}
          >
            TO WIN.
          </h1>
        </div>

        {/* Subtitle */}
        <div
          className="fade-up mt-10 max-w-xl"
          style={{ transitionDelay: "0.4s" }}
        >
          <p
            className="text-[#888] text-sm leading-relaxed"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            Every millisecond matters. Every data point counts.
            <br />
            We engineer performance at the absolute limit of physics.
          </p>
        </div>

        {/* CTAs */}
        <div
          className="fade-up flex items-center gap-6 mt-12"
          style={{ transitionDelay: "0.5s" }}
        >
          <a
            href="#"
            className="drs-button group flex items-center gap-3 bg-[#E8002D] text-white px-8 py-4 text-sm tracking-[0.15em] uppercase font-bold hover:bg-[#FF1801] transition-all"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            <span>ENTER THE PITS</span>
            <span className="inline-block transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>
          <a
            href="#"
            className="race-link text-[#888] hover:text-white text-sm tracking-[0.15em] uppercase transition-colors"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            VIEW TELEMETRY
          </a>
        </div>

        {/* Rev meter row */}
        <div
          className="fade-up mt-20 grid grid-cols-3 gap-1 max-w-md"
          style={{ transitionDelay: "0.6s" }}
        >
          {[
            { label: "RPM", value: "19,000", fill: 100 },
            { label: "SPEED", value: "340 km/h", fill: 85 },
            { label: "G-FORCE", value: "5.8G", fill: 72 },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2">
              <span
                className="text-[9px] tracking-[0.2em] text-[#555] uppercase"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                {stat.label}
              </span>
              <div className="h-[2px] bg-white/10 relative overflow-hidden">
                <div
                  className="rev-bar h-full"
                  style={{ width: "0%", ["--target-width" as string]: `${stat.fill}%` }}
                />
              </div>
              <span
                className="text-white text-xs font-medium"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                {stat.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span
          className="text-[9px] tracking-[0.25em] text-white uppercase"
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          SCROLL
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-white/50 to-transparent" />
      </div>
    </section>
  );
}
