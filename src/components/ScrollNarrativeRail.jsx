import { motion, useScroll, useSpring } from "motion/react";

export function ScrollNarrativeRail() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-28 bottom-24 left-6 z-20 hidden flex-col items-center xl:flex"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-sage" />
      <div className="relative my-2 w-px flex-1 overflow-hidden bg-sage/20">
        <motion.div
          style={{ scaleY }}
          className="h-full w-full origin-top bg-sage"
        />
      </div>
      <span className="h-1.5 w-1.5 rounded-full bg-sage/45" />
    </div>
  );
}
