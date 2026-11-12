import { useState, useEffect } from "react";
import logoImg from "../assets/logo.jpg";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
          ? "bg-[#0d1224]/80 shadow-[0_4px_30px_rgba(0,0,0,0.4)] backdrop-blur-xl"
          : "bg-transparent"
        }`}
    >
      {/* Bottom glow line */}
      <div
        className={`absolute bottom-0 left-0 right-0 h-px transition-opacity duration-300 ${scrolled ? "opacity-100" : "opacity-0"
          }`}
        style={{
          background:
            "linear-gradient(90deg, transparent, #16f2b3, #b249f8, transparent)",
        }}
      />

      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-10">
        {/* Logo */}
        <a
          href="#home"
          className="group relative z-50 flex items-center gap-2.5 transition-transform duration-300 hover:scale-105"
          aria-label="YIGE Home"
        >
          <div className="relative size-10 md:size-11 overflow-hidden rounded-full ring-2 ring-[#16f2b3]/60 shadow-[0_0_15px_rgba(22,242,179,0.35)] transition-all duration-300 group-hover:ring-[#16f2b3] group-hover:shadow-[0_0_25px_rgba(22,242,179,0.6)]">
            <img
              src={logoImg}
              alt="YIGE Logo"
              className="h-full w-full object-cover"
            />
          </div>
          <span className="font-display text-base md:text-lg font-semibold tracking-wider text-white transition-colors duration-300">
            <span className="text-[#16f2b3] font-mono text-sm md:text-base opacity-85">&lt;&#123;</span>
            <span className="mx-0.5 text-white group-hover:text-[#16f2b3] transition-colors duration-300">
              YIGE
            </span>
            <span className="text-[#16f2b3] font-mono text-sm md:text-base opacity-85">/&#125;&gt;</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative px-4 py-2 text-sm text-[#d3d8e8] transition-colors hover:text-[#16f2b3]"
            >
              {link.label}
              <span className="absolute bottom-0 left-1/2 h-[2px] w-0 -translate-x-1/2 bg-gradient-to-r from-[#16f2b3] to-[#b249f8] transition-all duration-300 group-hover:w-3/4" />
            </a>
          ))}
          <a
            href="#contact"
            className="ml-4 rounded-full border border-[#16f2b3] px-5 py-2 text-sm text-[#16f2b3] transition-all duration-300 hover:bg-[#16f2b3]/10 hover:shadow-[0_0_20px_rgba(22,242,179,0.15)]"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Hamburger with Frosted Glass Capsule */}
        <button
          type="button"
          className={`relative z-50 flex h-11 w-11 flex-col items-center justify-center gap-[5.5px] rounded-xl border transition-all duration-300 md:hidden ${
            menuOpen
              ? "border-[#16f2b3]/50 bg-[#101426]/80 text-[#16f2b3] shadow-[0_0_20px_rgba(22,242,179,0.3)] backdrop-blur-xl"
              : scrolled
              ? "border-white/10 bg-[#101426]/75 shadow-lg backdrop-blur-xl hover:border-[#16f2b3]/40"
              : "border-white/10 bg-[#0d1224]/60 backdrop-blur-md hover:border-[#16f2b3]/40"
          }`}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span
            className={`h-[2px] w-5 rounded-full bg-[#16f2b3] transition-all duration-300 ${
              menuOpen ? "translate-y-[7.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-[2px] w-5 rounded-full bg-[#16f2b3] transition-all duration-300 ${
              menuOpen ? "opacity-0 scale-0" : ""
            }`}
          />
          <span
            className={`h-[2px] w-5 rounded-full bg-[#16f2b3] transition-all duration-300 ${
              menuOpen ? "-translate-y-[7.5px] -rotate-45" : ""
            }`}
          />
        </button>

        {/* Mobile Menu Overlay with Full Frosted Glass Blur */}
        <div
          className={`fixed inset-0 z-40 transition-all duration-500 md:hidden ${
            menuOpen
              ? "opacity-100 pointer-events-auto backdrop-blur-2xl bg-[#0a0d1a]/80"
              : "opacity-0 pointer-events-none backdrop-blur-none bg-transparent"
          }`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setMenuOpen(false);
          }}
        >
          {/* Subtle Ambient Glowing Blobs */}
          <div className="pointer-events-none absolute -top-20 -left-20 size-72 rounded-full bg-[#16f2b3]/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-20 size-72 rounded-full bg-[#b249f8]/15 blur-3xl" />

          <div
            className="flex min-h-full flex-col items-center justify-center gap-6 overflow-y-auto px-6 py-20"
            onClick={(e) => {
              if (e.target === e.currentTarget) setMenuOpen(false);
            }}
          >
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="group flex items-center text-xl font-medium text-[#d3d8e8] transition-all duration-300 hover:text-[#16f2b3] sm:text-2xl"
                style={{
                  transitionDelay: menuOpen ? `${index * 50}ms` : "0ms",
                  transform: menuOpen ? "translateY(0)" : "translateY(20px)",
                  opacity: menuOpen ? 1 : 0,
                }}
              >
                <span className="mr-2 font-mono text-xs text-[#16f2b3]">
                  0{index + 1}.
                </span>
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-full border border-[#16f2b3] bg-[#16f2b3]/10 px-8 py-3 text-base font-semibold text-[#16f2b3] shadow-[0_0_20px_rgba(22,242,179,0.15)] transition-all duration-300 hover:bg-[#16f2b3] hover:text-[#0d1224] hover:shadow-[0_0_25px_rgba(22,242,179,0.4)] sm:text-lg"
              style={{
                transitionDelay: menuOpen ? `${navLinks.length * 50}ms` : "0ms",
                transform: menuOpen ? "translateY(0)" : "translateY(20px)",
                opacity: menuOpen ? 1 : 0,
              }}
            >
              Hire Me
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}

