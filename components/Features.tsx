"use client";

const features = [
  {
    code: "SYS.01",
    title: "LIVE TIMING",
    description:
      "Sub-millisecond precision. Real-time gap analysis. Every position change the moment it happens.",
    icon: "⏱",
  },
  {
    code: "SYS.02",
    title: "TELEMETRY",
    description:
      "Throttle, brake, DRS, ERS. Full car data visualised lap by lap with engineer-grade overlays.",
    icon: "📡",
  },
  {
    code: "SYS.03",
    title: "STRATEGY",
    description:
      "Pit window predictions. Tyre degradation models. Undercut and overcut simulations.",
    icon: "🏁",
  },
  {
    code: "SYS.04",
    title: "HEAD-TO-HEAD",
    description:
      "Compare any two drivers across any circuit. Sector by sector. Corner by corner.",
    icon: "⚡",
  },
];

export default function Features() {
  return (
    <section className="relative py-32 bg-[#0A0A0A] overflow-hidden">
      {/* Background diagonal */}
      <div
        className="absolute right-0 top-0 w-1/3 h-full opacity-[0.03]"
        style={{
          background:
            "repeating-linear-gradient(-45deg, #E8002D, #E8002D 1px, transparent 1px, transparent 20px)",
        }}
      />

      <div className="px-8 md:px-16">
        {/* Header */}
        <div className="mb-20 fade-up">
          <div
            className="text-[#E8002D] text-[10px] tracking-[0.3em] uppercase mb-4"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            — 03 / SYSTEMS
          </div>
          <h2
            className="text-[clamp(2.5rem,6vw,5rem)] font-black uppercase leading-none text-white"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            ENGINEERED
            <br />
            <span
              style={{
                WebkitTextStroke: "1px rgba(255,255,255,0.2)",
                color: "transparent",
              }}
            >
              FOR SPEED.
            </span>
          </h2>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.04]">
          {features.map((f, i) => (
            <div
              key={f.code}
              className="fade-up bg-[#0A0A0A] p-8 group hover:bg-[#111] transition-colors cursor-pointer"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {/* Code */}
              <div
                className="text-[#E8002D]/50 text-[9px] tracking-[0.25em] mb-6 group-hover:text-[#E8002D] transition-colors"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                {f.code}
              </div>

              {/* Icon */}
              <div className="text-2xl mb-6 grayscale group-hover:grayscale-0 transition-all">
                {f.icon}
              </div>

              {/* Title */}
              <div
                className="text-white text-xl font-bold uppercase tracking-[0.05em] mb-3 group-hover:text-[#E8002D] transition-colors"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                {f.title}
              </div>

              {/* Description */}
              <p
                className="text-[#555] text-xs leading-relaxed"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                {f.description}
              </p>

              {/* Bottom line */}
              <div className="mt-8 h-px bg-white/5 group-hover:bg-[#E8002D]/30 transition-colors" />
            </div>
          ))}
        </div>

        {/* Full-width CTA banner */}
        <div className="mt-24 relative overflow-hidden bg-[#E8002D] p-12 md:p-16 fade-up">
          {/* Diagonal stripes */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, #000 0px, #000 2px, transparent 2px, transparent 20px)",
            }}
          />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div>
              <div
                className="text-white/60 text-[10px] tracking-[0.3em] uppercase mb-3"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                LIGHTS OUT IN 3... 2... 1...
              </div>
              <h3
                className="text-[clamp(2rem,4vw,3.5rem)] font-black uppercase text-white leading-none"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                READY TO RACE?
              </h3>
            </div>
            <a
              href="#"
              className="drs-button shrink-0 bg-white text-[#E8002D] px-10 py-4 text-sm tracking-[0.2em] uppercase font-black hover:bg-[#111] hover:text-white transition-all"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              START YOUR ENGINE →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
