import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { MessageCircle, ArrowRight, Aperture } from "lucide-react";

const WHATSAPP = "https://wa.me/5512981635089";
const IMG =
  "https://images.pexels.com/photos/31948306/pexels-photo-31948306.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.08]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "10%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.55, 0.8]);

  return (
    <section
      id="topo"
      ref={ref}
      className="relative grain min-h-[calc(100svh-5.25rem)] flex items-center pt-4 pb-6 sm:pt-10 sm:pb-12 overflow-hidden"
    >
      {/* Ambient background glow */}
      <div
        className="absolute -top-1/4 -right-1/4 w-[60vw] h-[60vw] rounded-full opacity-[0.07] blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, var(--color-accent), transparent 60%)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid md:grid-cols-12 gap-8 md:gap-10 items-center">
          {/* Text column */}
          <motion.div
            className="md:col-span-7 order-1"
            style={{ y: textY }}
          >
            {/* Frame mark */}
            <motion.div
              className="flex items-center gap-3 mb-5 sm:mb-7"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <Aperture className="w-4 h-4 text-[var(--color-accent-bright)]" strokeWidth={1.5} />
              <span className="label-mono">Roll 01 · Frame 01 · Estúdio</span>
              <span className="hidden sm:block h-px w-12 bg-[var(--color-border-bright)]" />
            </motion.div>

            {/* Headline */}
            <h1 className="font-display text-[var(--color-text)] leading-[0.98] tracking-[-0.03em] text-[2rem] sm:text-[3.4rem] md:text-[4rem] lg:text-[4rem] xl:text-[4rem]">
              <motion.span
                className="block"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                A luz é a única
              </motion.span>
              <motion.span
                className="block italic text-[var(--color-accent-bright)]"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                língua que falamos
              </motion.span>
              <motion.span
                className="block"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              >
                com fluência.
              </motion.span>
            </h1>

            {/* Subtitle */}
            <motion.p
              className="mt-5 sm:mt-7 max-w-xl text-[var(--color-text-muted)] text-base sm:text-lg leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
            >
              Fotografia autoral em São José dos Campos. Retratos, eventos e ensaios
              construídos com direção de luz, composição editorial e o cuidado de quem
              trata cada clique como uma página de uma história que vale a pena revisitar.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="mt-6 sm:mt-8 flex flex-row flex-wrap items-center gap-3 sm:gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.62 }}
            >
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-[var(--radius-control)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-bright)] text-[var(--color-accent-contrast)] font-semibold text-sm sm:text-base px-5 sm:px-6 py-3 sm:py-3.5 transition-colors duration-300 shadow-[0_10px_30px_-10px_rgba(217,119,6,0.6)]"
              >
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2} />
                Agendar sessão
              </a>
              <a
                href="#portfolio"
                className="group inline-flex items-center gap-2 rounded-[var(--radius-control)] border-2 border-[var(--color-border-bright)] hover:border-[var(--color-accent)] bg-white/5 backdrop-blur-sm text-[var(--color-text)] font-medium text-sm sm:text-base px-5 sm:px-6 py-3 sm:py-3.5 transition-colors duration-300"
              >
                Ver portfólio
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} />
              </a>
            </motion.div>

            {/* Meta strip */}
            <motion.div
              className="hidden sm:flex items-center gap-6 mt-9 pt-6 border-t border-[var(--color-border)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <div className="flex flex-col">
                <span className="font-mono text-[0.6rem] tracking-[0.2em] uppercase text-[var(--color-text-faint)]">
                  Cidade
                </span>
                <span className="text-sm text-[var(--color-text)] mt-1">São José dos Campos</span>
              </div>
              <span className="h-8 w-px bg-[var(--color-border)]" />
              <div className="flex flex-col">
                <span className="font-mono text-[0.6rem] tracking-[0.2em] uppercase text-[var(--color-text-faint)]">
                  Formato
                </span>
                <span className="text-sm text-[var(--color-text)] mt-1">Estúdio & externa</span>
              </div>
              <span className="h-8 w-px bg-[var(--color-border)]" />
              <div className="flex flex-col">
                <span className="font-mono text-[0.6rem] tracking-[0.2em] uppercase text-[var(--color-text-faint)]">
                  Entrega
                </span>
                <span className="text-sm text-[var(--color-text)] mt-1">Galeria + arquivos</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Image column — viewfinder framed */}
          <motion.div
            className="md:col-span-5 order-2 relative"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative aspect-[4/5] sm:aspect-[3/4] md:aspect-[4/5] max-h-[35vh] sm:max-h-[60vh] md:max-h-[68vh] overflow-hidden rounded-[var(--radius-stage)] border border-[var(--color-border-bright)]">
              <motion.img
                src={IMG}
                alt="Cena urbana capturada com direção de luz — referência de atmosfera fotográfica."
                className="w-full h-full object-cover"
                style={{ y: imgY, scale: imgScale }}
                loading="eager"
              />
              {/* Duotone overlay */}
              <motion.div
                className="absolute inset-0"
                style={{
                  opacity: overlayOpacity,
                  background:
                    "linear-gradient(160deg, rgba(14,11,8,0.7) 0%, rgba(154,52,18,0.35) 45%, rgba(14,11,8,0.85) 100%)",
                  mixBlendMode: "multiply",
                }}
                aria-hidden="true"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 40%, rgba(14,11,8,0.6) 100%)",
                }}
                aria-hidden="true"
              />

              {/* Viewfinder corner marks */}
              <div className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-[var(--color-accent-bright)]/80" aria-hidden="true" />
              <div className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-[var(--color-accent-bright)]/80" aria-hidden="true" />
              <div className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-[var(--color-accent-bright)]/80" aria-hidden="true" />
              <div className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-[var(--color-accent-bright)]/80" aria-hidden="true" />

              {/* Exposure metadata bottom */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-3 font-mono text-[0.55rem] tracking-[0.18em] uppercase text-[var(--color-text)]/80 bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-[2px]">
                <span>f/2.8</span>
                <span className="text-[var(--color-text-faint)]">·</span>
                <span>1/250</span>
                <span className="text-[var(--color-text-faint)]">·</span>
                <span>ISO 400</span>
              </div>
            </div>

            {/* Floating caption */}
            <motion.div
              className="hidden md:block mt-4 max-w-[200px] bg-[var(--color-surface-elevated)] border border-[var(--color-border)] rounded-[var(--radius-card)] px-4 py-3 shadow-[var(--shadow-elevated)]"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1 }}
            >
              <p className="font-mono text-[0.55rem] tracking-[0.2em] uppercase text-[var(--color-accent-bright)]">
                Sobre a imagem
              </p>
              <p className="mt-1.5 text-xs text-[var(--color-text-muted)] leading-relaxed">
                Atmosfera de referência. Cada sessão constrói sua própria luz.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
