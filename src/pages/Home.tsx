import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import ModuleCard from "@/components/ModuleCard";
import { modules } from "@/data/mockData";

const Home = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (heroRef.current) {
      const els = heroRef.current.querySelectorAll("[data-animate]");
      gsap.fromTo(
        els,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, stagger: 0.15, duration: 0.8, ease: "power3.out" }
      );
    }

    if (cardsRef.current) {
      const cards = cardsRef.current.querySelectorAll("[data-card]");
      gsap.fromTo(
        cards,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.6,
          ease: "power2.out",
          delay: 0.6,
        }
      );
    }
  }, []);

  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Hero */}
      <section ref={heroRef} className="container mx-auto px-6 py-20 text-center max-w-3xl">
        <h1
          data-animate
          className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-foreground mb-6"
        >
          Understand Technology
          <br />
          <span className="gradient-text">Before You Choose It.</span>
        </h1>
        <p
          data-animate
          className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-xl mx-auto"
        >
          A modular decision intelligence platform that translates complex
          specifications into clear, actionable recommendations.
        </p>
        <button
          data-animate
          onClick={() => {
            cardsRef.current?.scrollIntoView({ behavior: "smooth" });
          }}
          className="btn-primary-glow rounded-lg px-8 py-3 text-sm font-semibold"
        >
          Explore Modules
        </button>
      </section>

      {/* Modules */}
      <section ref={cardsRef} className="container mx-auto px-6 py-10">
        <h2 className="text-2xl font-bold text-foreground mb-8 text-center">
          Available Modules
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {modules.map((mod, i) => (
            <div key={mod.id} data-card>
              <ModuleCard module={mod} index={i} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
