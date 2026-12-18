import { motion, useScroll, useSpring } from "motion/react";

// A thin accent-coloured bar at the top of the page that fills as you scroll.
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] bg-accent origin-left z-30"
      style={{ scaleX }}
    />
  );
};

export default ScrollProgress;
