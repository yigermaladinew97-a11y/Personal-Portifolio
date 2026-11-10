import logoImg from "../assets/logo.jpg";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/5 bg-[#0a0d1a] py-12">
      {/* Top glowing line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, #16f2b3, #b249f8, #ff6b6b, transparent)",
        }}
      />

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 sm:flex-row md:px-10">
        {/* Logo & copyright */}
        <div className="flex flex-col items-center gap-2 sm:items-start">
          <a
            href="#home"
            className="group flex items-center gap-2.5 font-display text-base font-semibold tracking-wider transition-transform duration-300 hover:scale-105"
            aria-label="YIGE Home"
          >
            <div className="relative size-8 overflow-hidden rounded-full ring-2 ring-[#16f2b3]/50 shadow-[0_0_10px_rgba(22,242,179,0.25)] transition-all duration-300 group-hover:ring-[#16f2b3]">
              <img
                src={logoImg}
                alt="YIGE Logo"
                className="h-full w-full object-cover"
              />
            </div>
            <span>
              <span className="text-[#16f2b3] font-mono text-sm opacity-85">&lt;&#123;</span>
              <span className="mx-0.5 text-white group-hover:text-[#16f2b3] transition-colors duration-300">
                YIGE
              </span>
              <span className="text-[#16f2b3] font-mono text-sm opacity-85">/&#125;&gt;</span>
            </span>
          </a>
          <p className="font-mono text-xs text-[#8892b0] text-center sm:text-left">
            © {currentYear} Developer Portfolio. Designed & Built with ❤️ and code.
          </p>
        </div>

        {/* Tech stack badge */}
        <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-xs text-[#8892b0]">
          <span>Built with</span>
          <span className="rounded bg-white/5 px-2 py-0.5 text-[#16f2b3]">
            React
          </span>
          <span className="rounded bg-white/5 px-2 py-0.5 text-[#38bdf8]">
            Tailwind CSS
          </span>
          <span className="rounded bg-white/5 px-2 py-0.5 text-[#b249f8]">
            Vite
          </span>
        </div>

        {/* Back to top button */}
        <button
          onClick={scrollToTop}
          type="button"
          aria-label="Back to top"
          className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#101426] px-4 py-2 font-mono text-xs text-[#d3d8e8] transition-all duration-300 hover:border-[#16f2b3]/50 hover:text-[#16f2b3] hover:shadow-[0_0_15px_rgba(22,242,179,0.2)] hover:-translate-y-0.5"
        >
          <span>Back to Top</span>
          <svg
            className="size-3.5 transition-transform duration-300 group-hover:-translate-y-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 10l7-7m0 0l7 7m-7-7v18"
            />
          </svg>
        </button>
      </div>
    </footer>
  );
}

