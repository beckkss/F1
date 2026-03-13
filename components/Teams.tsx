"use client";

const teams = [
  {
    position: "01",
    name: "RED BULL RACING",
    pts: "486",
    driver: "VER / PER",
    color: "#1E3F80",
    accent: "#FFD700",
  },
  {
    position: "02",
    name: "FERRARI",
    pts: "441",
    driver: "LEC / SAI",
    color: "#E8002D",
    accent: "#FFD700",
  },
  {
    position: "03",
    name: "MERCEDES",
    pts: "409",
    driver: "HAM / RUS",
    color: "#00D2BE",
    accent: "#ffffff",
  },
  {
    position: "04",
    name: "McLAREN",
    pts: "301",
    driver: "NOR / PIA",
    color: "#FF8000",
    accent: "#ffffff",
  },
  {
    position: "05",
    name: "ASTON MARTIN",
    pts: "244",
    driver: "ALO / STR",
    color: "#006F62",
    accent: "#FFD700",
  },
];

export default function Teams() {
  return (
    <section className="relative py-32 bg-[#0D0D0D]">
      <div className="px-8 md:px-16">
        {/* Section header */}
        <div className="flex items-center justify-between mb-16">
          <div className="fade-up">
            <div
              className="text-[#E8002D] text-[10px] tracking-[0.3em] uppercase mb-3"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              — 02 / CONSTRUCTORS
            </div>
            <h2
              className="text-[clamp(2rem,4vw,3.5rem)] font-black uppercase text-white leading-none"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              THE GRID
            </h2>
          </div>
          <a
            href="#"
            className="race-link hidden md:inline-flex items-center gap-2 text-[#888] hover:text-white text-xs tracking-[0.15em] uppercase transition-colors"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            FULL STANDINGS →
          </a>
        </div>

        {/* Teams list */}
        <div className="space-y-px">
          {teams.map((team, i) => (
            <div
              key={team.name}
              className="fade-up group relative flex items-center gap-6 p-6 bg-[#0A0A0A] hover:bg-[#111] transition-all duration-300 cursor-pointer overflow-hidden"
              style={{ transitionDelay: `${i * 0.06}s` }}
            >
              {/* Color accent bar */}
              <div
                className="absolute left-0 top-0 bottom-0 w-0.5 transition-all duration-300 group-hover:w-1"
                style={{ backgroundColor: team.color }}
              />

              {/* Position */}
              <div
                className="text-[#333] text-2xl font-black w-10 shrink-0 group-hover:text-[#555] transition-colors"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                {team.position}
              </div>

              {/* Team color dot */}
              <div
                className="w-3 h-3 shrink-0 skew-x-[-15deg]"
                style={{ backgroundColor: team.color }}
              />

              {/* Name */}
              <div className="flex-1">
                <div
                  className="text-white text-base font-bold tracking-[0.05em] group-hover:text-[#E8002D] transition-colors"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                >
                  {team.name}
                </div>
                <div
                  className="text-[#555] text-[10px] tracking-widest mt-0.5"
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  {team.driver}
                </div>
              </div>

              {/* Points */}
              <div className="text-right">
                <div
                  className="text-white text-xl font-black"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                >
                  {team.pts}
                </div>
                <div
                  className="text-[#555] text-[9px] tracking-widest"
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  PTS
                </div>
              </div>

              {/* Arrow */}
              <div className="text-[#333] group-hover:text-[#E8002D] group-hover:translate-x-1 transition-all duration-200 text-lg font-light">
                →
              </div>

              {/* Hover shimmer */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `linear-gradient(90deg, transparent, ${team.color}08, transparent)`,
                }}
              />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 flex justify-center fade-up">
          <a
            href="#"
            className="drs-button group border border-[#E8002D]/40 hover:border-[#E8002D] text-[#E8002D] px-10 py-4 text-sm tracking-[0.2em] uppercase font-bold transition-all hover:bg-[#E8002D] hover:text-white"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            ENTER THE PITS →
          </a>
        </div>
      </div>
    </section>
  );
}
