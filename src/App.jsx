import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Education from "./components/Education";

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#0d1224] font-sans text-white">
      {/* Floating glow orbs */}
      <div className="glow-orb glow-orb-1" />
      <div className="glow-orb glow-orb-2" />
      <div className="glow-orb glow-orb-3" />

      {/* Main content wrapper */}
      <div className="relative z-10">
        <Navbar />

        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Education />

          {/* Placeholder sections */}
          {["projects", "contact"].map((id) => (
            <section
              key={id}
              id={id}
              className="flex min-h-[50vh] flex-col items-center justify-center border-t border-white/5 px-6"
            >
              <div className="glass-card rounded-xl p-10 text-center">
                <p className="font-mono text-xs uppercase tracking-widest text-[#16f2b3]">
                  Coming next
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold capitalize">
                  {id}
                </h2>
                <p className="mt-3 text-sm text-[#8892b0]">
                  Will be built in an upcoming step
                </p>
              </div>
            </section>
          ))}
        </main>
      </div>
    </div>
  );
}
