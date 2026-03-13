export default function Footer() {
  return (
    <footer className="relative bg-[#080808] border-t border-white/5 py-16 px-8 md:px-16">
      <div className="grid md:grid-cols-4 gap-12 mb-16">
        {/* Brand */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="relative w-7 h-7">
              <div className="absolute inset-0 bg-[#E8002D] skew-x-[-12deg]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span
                  className="text-white font-black text-xs z-10 relative"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                >
                  A
                </span>
              </div>
            </div>
            <span
              className="text-white font-black text-lg tracking-[0.15em] uppercase"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              APEX
            </span>
          </div>
          <p
            className="text-[#444] text-xs leading-relaxed max-w-xs"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            Engineering performance at the absolute limit of what the laws of physics allow.
            Every corner. Every straight. Every tenth.
          </p>
        </div>

        {/* Links */}
        {[
          {
            title: "RACING",
            links: ["Schedule", "Results", "Standings", "Circuits"],
          },
          {
            title: "PLATFORM",
            links: ["Live Timing", "Telemetry", "Analytics", "API"],
          },
        ].map((col) => (
          <div key={col.title}>
            <div
              className="text-[#E8002D] text-[9px] tracking-[0.25em] uppercase mb-4"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              {col.title}
            </div>
            <ul className="space-y-3">
              {col.links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="race-link text-[#444] hover:text-white text-xs tracking-wide transition-colors"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom */}
      <div className="sector-divider mb-6" />
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <span
          className="text-[#333] text-[10px] tracking-[0.2em]"
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          © 2025 APEX FORMULA ONE. ALL RIGHTS RESERVED.
        </span>
        <div className="flex items-center gap-6">
          {["Privacy", "Terms", "Cookies"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-[#333] hover:text-white text-[10px] tracking-[0.1em] uppercase transition-colors"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
