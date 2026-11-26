import { Suspense, lazy, useEffect, useState } from "react";
import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { SpaceSection } from "./components/SpaceSection";
import { MenuSection } from "./components/MenuSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { DeliverySection } from "./components/DeliverySection";
import { LocationHoursSection } from "./components/LocationHoursSection";
import { FloatingDock } from "./components/FloatingDock";
import { Footer } from "./components/Footer";
import { ScrollNarrativeRail } from "./components/ScrollNarrativeRail";

const BotanicalScrollScene3D = lazy(() => import("./components/BotanicalScrollScene3D"));

export function App() {
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    const checkCapability = () => {
      const isDesktop = window.innerWidth >= 1024;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const saveData = Boolean(navigator.connection?.saveData);
      const lowCores =
        typeof navigator.hardwareConcurrency === "number" &&
        navigator.hardwareConcurrency <= 2;

      setEnable3D(isDesktop && !reduced && !saveData && !lowCores);
    };

    checkCapability();
    window.addEventListener("resize", checkCapability, { passive: true });
    return () => window.removeEventListener("resize", checkCapability);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] bg-background text-ink">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-sage-deep focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-background"
        >
          Pular para o conteúdo principal
        </a>

        <div aria-hidden="true" className="paper-grain" />

        {/* Camada 3D contínua sincronizada com o scroll (desktop apenas, fallback nulo no mobile) */}
        {enable3D && (
          <Suspense fallback={null}>
            <BotanicalScrollScene3D />
          </Suspense>
        )}

        <ScrollNarrativeRail />
        <Navbar />

        <main id="conteudo-principal">
          <Hero />
          <SpaceSection />
          <MenuSection />
          <ExperienceSection />
          <DeliverySection />
          <LocationHoursSection />
        </main>

        <FloatingDock />
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
