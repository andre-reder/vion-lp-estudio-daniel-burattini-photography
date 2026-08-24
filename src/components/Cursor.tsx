import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<"default" | "hover" | "down">("default");
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 600, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 600, damping: 40, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);
      const el = e.target as HTMLElement;
      const interactive = el.closest('a, button, [role="button"], input, textarea, [data-cursor="hover"]');
      setVariant(interactive ? "hover" : "default");
    };
    const down = () => setVariant((v) => (v === "hover" ? "down" : v));
    const up = () => setVariant((v) => (v === "down" ? "hover" : v));
    const leave = () => setVisible(false);
    const enter = () => setVisible(true);

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseenter", enter);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
    };
  }, [x, y, visible]);

  if (!enabled) return null;

  const size = variant === "hover" ? 56 : variant === "down" ? 44 : 14;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed top-0 left-0 z-[100] pointer-events-none"
          style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            className="rounded-full border flex items-center justify-center"
            style={{
              width: size,
              height: size,
              borderColor: variant === "default" ? "rgba(217,119,6,0.7)" : "rgba(245,158,11,0.9)",
              backgroundColor: variant === "default" ? "rgba(217,119,6,0.18)" : "rgba(245,158,11,0.06)",
            }}
            animate={{ width: size, height: size }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
          >
            {variant === "hover" && (
              <span className="font-mono text-[8px] tracking-widest text-[#f59e0b] uppercase select-none">
                ●
              </span>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
