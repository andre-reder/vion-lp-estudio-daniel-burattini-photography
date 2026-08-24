import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from "framer-motion";

const LINES = [
  "Uma fotografia não documenta um instante.",
  "Ela propõe uma leitura do que ficou invisível a olho nu —",
  "a tensão antes do sorriso, a luz que só existiu por um segundo,",
  "o silêncio entre duas pessoas que se reconhecem.",
];

function ManifestoLine({
  line,
  index,
  total,
  progress,
  reduce,
}: {
  line: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduce: boolean | null;
}) {
  const start = index / total;
  const end = (index + 1) / total;
  const color = useTransform(
    progress,
    [start, end],
    reduce
      ? ["rgba(242,235,221,1)", "rgba(242,235,221,1)"]
      : ["rgba(168,155,133,0.32)", "rgba(242,235,221,1)"]
  );
  return (
    <motion.p style={{ color }} className="block">
      {line}
    </motion.p>
  );
}

export default function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.4"],
  });

  return (
    <section
      id="manifesto"
      ref={ref}
      className="relative py-24 sm:py-32 lg:py-40 bg-[var(--color-surface)] border-y border-[var(--color-border)] overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          className="flex items-center gap-3 mb-10 sm:mb-14"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="label-mono">Roll 01 · Frame 02 · Manifesto</span>
          <span className="h-px w-16 bg-[var(--color-border-bright)]" />
        </motion.div>

        <div className="font-display text-[1.6rem] sm:text-[2.4rem] lg:text-[3rem] leading-[1.15] tracking-[-0.02em] text-[var(--color-text)]">
          {LINES.map((line, i) => (
            <ManifestoLine
              key={i}
              line={line}
              index={i}
              total={LINES.length}
              progress={scrollYProgress}
              reduce={reduce}
            />
          ))}
        </div>

        <motion.div
          className="mt-12 sm:mt-16 grid sm:grid-cols-2 gap-8 sm:gap-12 max-w-3xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            O Estúdio Daniel Burattini existe para isso: traduzir pessoas, celebrações e
            marcas em imagens que resistem ao tempo. Não buscamos a pose perfeita —
            buscamos o momento em que a guarda baixa e a verdade aparece.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Cada sessão começa por uma conversa. Antes da câmera, vêm a escuta, o
            briefing e a escolha de uma linguagem visual que faça sentido para quem
            será fotografado. A luz vem depois — e ela sempre vem.
          </p>
        </motion.div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, var(--color-accent), transparent)" }}
        aria-hidden="true"
      />
    </section>
  );
}
