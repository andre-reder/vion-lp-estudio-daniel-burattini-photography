import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] z-[70] origin-left"
      style={{ scaleX, backgroundColor: "var(--color-accent)" }}
      aria-hidden="true"
    >
      <div className="absolute right-0 top-0 h-full w-2 bg-[var(--color-accent-bright)]" />
    </motion.div>
  );
}
