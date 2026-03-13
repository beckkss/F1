"use client";
import { useEffect, useRef, useState } from "react";

const stats = [
  { number: "23", label: "Grands Prix", sublabel: "2025 Season" },
  { number: "10", label: "Teams", sublabel: "Constructor entries" },
  { number: "20", label: "Drivers", sublabel: "World champions & rising stars" },
  { number: "340", label: "km/h", sublabel: "Top speed recorded" },
];

const sectors = [
  {
    sector: "S1",
    time: "23.847",
    delta: "-0.124",
    color: "#FFD700",
    label: "FASTEST",
  },
  {
    sector: "S2",
    time: "31.203",
    delta: "+0.056",
    color: "#9B59B6",
    label: "PURPLE",
  },
  {
    sector: "S3",
    time: "19.558",
    delta: "-0.311",
    color: "#FFD700",
    label: "FASTEST",
  },
];

function AnimatedNumber({ target }: { target: string }) {
  const [display, setDisplay] = useState("0");
  const ref = useRef<HTMLDivElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;
          const numeric = parseInt(target.replace(/\D/g, ""));
          const duration = 1500;
          const steps = 40;
          let current = 0;
          const increment = numeric / steps;
          const timer = setInterval(() => {
            current += increment;
            if (current >= numeric) {
              current = numeric;
              clearInterval(timer);
            }
            setDisplay(Math.floor(current).toString());
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <div ref={ref}>{display}</div>;
}

export default function Stats() {
  return (
    <section className="relative py-32 bg-[#0A0A0A] overflow-hidden">
      {/* Red accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E8002D] to-transparent opacity-30" />

      <div className="px-8 md:px-16">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-16 fade-up">
          <div
            className="text-[#E8002D] text-[10px] tracking-[0.3em] uppercase"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            — 00 / SECTOR DATA
          </div>
          <div className="flex-1 h-px bg-white/5" />
        </div>

        {/* Big stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 mb-24 fade-up">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-[#0A0A0A] p-8 hover:bg-[#111] transition-colors group"
            >
              <div
                className="text-[clamp(3rem,6vw,5rem)] font-black leading-none text-white group-hover:text-[#E8002D] transition-colors duration-300"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                <AnimatedNumber target={stat.number} />
              </div>
              <div
                className="text-white text-xs tracking-[0.1em] uppercase mt-2"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                {stat.label}
              </div>
              <div
                className="text-[#555] text-[10px] mt-1"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                {stat.sublabel}
              </div>
            </div>
          ))}
        </div>

        {/* Telemetry panel */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: sector timing */}
          <div className="fade-up">
            <div
              className="text-[#888] text-[10px] tracking-[0.25em] uppercase mb-6"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              LIVE SECTOR TIMES — LAP 47/58
            </div>
            <div className="space-y-px">
              {sectors.map((s, i) => (
                <div
                  key={s.sector}
                  className="flex items-center gap-4 bg-[#111] p-4 group hover:bg-[#161616] transition-colors"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div
                    className="w-8 text-[#555] text-xs"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    {s.sector}
                  </div>
                  <div
                    className="flex-1 text-white font-medium text-sm"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    {s.time}
                  </div>
                  <div
                    className="text-xs font-medium px-2 py-0.5"
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      color: s.color,
                      backgroundColor: `${s.color}15`,
                    }}
                  >
                    {s.delta}
                  </div>
                  <div
                    className="text-[9px] tracking-widest"
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      color: s.color,
                    }}
                  >
                    {s.label}
                  </div>
                  {/* sector fill bar */}
                  <div className="w-16 h-px bg-white/10 relative overflow-hidden">
                    <div
                      className="absolute left-0 top-0 h-full"
                      style={{
                        background: s.color,
                        width: `${75 + i * 8}%`,
                        opacity: 0.7,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div
              className="mt-4 text-[#E8002D] text-[10px] tracking-[0.2em]"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              TOTAL — 1:14.608 ← FASTEST LAP
            </div>
          </div>

          {/* Right: feature text */}
          <div className="fade-up" style={{ transitionDelay: "0.2s" }}>
            <h2
              className="text-[clamp(2.5rem,5vw,4.5rem)] font-black uppercase leading-[0.95] text-white mb-6"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              PRECISION
              <br />
              <span
                style={{
                  WebkitTextStroke: "1px rgba(255,255,255,0.25)",
                  color: "transparent",
                }}
              >
                ENGINEERED.
              </span>
            </h2>
            <p
              className="text-[#666] text-sm leading-relaxed mb-8"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              Real-time telemetry. Sector-by-sector analysis. Every tenth of a
              second visualised with surgical precision. This is what separates
              champions from the rest of the grid.
            </p>
            <a
              href="#"
              className="race-link inline-flex items-center gap-2 text-[#E8002D] text-sm tracking-[0.15em] uppercase"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              VIEW FULL TELEMETRY →
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
    </section>
  );
}
