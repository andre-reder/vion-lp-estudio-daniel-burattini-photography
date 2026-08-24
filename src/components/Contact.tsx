import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { MessageCircle, Phone, MapPin, Camera, ArrowRight, Clock } from "lucide-react";

const WHATSAPP = "https://wa.me/5512981635089";
const FACEBOOK = "https://www.facebook.com/608047095916741";
const PHONE_DISPLAY = "(12) 98163-5089";

function MagneticButton({
  href,
  children,
  primary = true,
}: {
  href: string;
  children: ReactNode;
  primary?: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 18 });
  const sy = useSpring(y, { stiffness: 250, damping: 18 });

  const onMove = (e: MouseEvent) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const mx = e.clientX - (rect.left + rect.width / 2);
    const my = e.clientY - (rect.top + rect.height / 2);
    x.set(mx * 0.25);
    y.set(my * 0.25);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.97 }}
      className={
        primary
          ? "group inline-flex items-center justify-center gap-2.5 rounded-[var(--radius-control)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-bright)] text-[var(--color-accent-contrast)] font-semibold text-base sm:text-lg px-7 sm:px-9 py-4 sm:py-5 transition-colors duration-300 shadow-[0_20px_50px_-15px_rgba(217,119,6,0.55)]"
          : "group inline-flex items-center justify-center gap-2.5 rounded-[var(--radius-control)] border-2 border-[var(--color-border-bright)] hover:border-[var(--color-accent)] bg-white/5 backdrop-blur-sm text-[var(--color-text)] font-medium text-base px-7 py-4 sm:py-5 transition-colors duration-300"
      }
    >
      {children}
    </motion.a>
  );
}

export default function Contact() {
  return (
    <section
      id="contato"
      className="relative py-24 sm:py-32 lg:py-40 overflow-hidden grain"
    >
      {/* Ambient glow */}
      <div
        className="absolute -bottom-1/4 left-1/2 -translate-x-1/2 w-[80vw] h-[60vw] rounded-full opacity-[0.08] blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, var(--color-accent), transparent 60%)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Eyebrow */}
        <motion.div
          className="flex items-center justify-center gap-3 mb-8"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="h-px w-10 bg-[var(--color-border-bright)]" />
          <span className="label-mono">Roll 02 · Frame 05 · Contato</span>
          <span className="h-px w-10 bg-[var(--color-border-bright)]" />
        </motion.div>

        {/* Headline */}
        <motion.h2
          className="text-center font-display text-[2.2rem] sm:text-[3.4rem] lg:text-[3.6rem] leading-[1] tracking-[-0.03em] text-[var(--color-text)] max-w-4xl mx-auto w-full"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          Que tal a sua história
          <span className="block italic text-[var(--color-accent-bright)]">ser a próxima a ser fotografada?</span>
        </motion.h2>

        <motion.p
          className="text-center mt-7 max-w-2xl mx-auto w-full text-[var(--color-text-muted)] leading-relaxed text-base sm:text-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Conte sua ideia em poucas palavras no WhatsApp. Respondemos com uma proposta
          clara — sem compromisso, sem pressa. A luz está pronta quando você estiver.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 sm:mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.7, delay: 0.18 }}
        >
          <MagneticButton href={WHATSAPP}>
            <MessageCircle className="w-5 h-5" strokeWidth={2} />
            Agendar pelo WhatsApp
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} />
          </MagneticButton>
          <MagneticButton href={FACEBOOK} primary={false}>
            <Camera className="w-5 h-5" strokeWidth={1.5} />
            Ver no Facebook
          </MagneticButton>
        </motion.div>

        {/* Contact cards */}
        <motion.div
          className="grid sm:grid-cols-3 gap-5 sm:gap-6 mt-16 sm:mt-20 max-w-4xl mx-auto w-full"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10% 0px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
        >
          {[
            {
              icon: Phone,
              label: "Telefone",
              value: PHONE_DISPLAY,
              href: `tel:+5512981635089`,
            },
            {
              icon: MapPin,
              label: "Cidade",
              value: "São José dos Campos · SP",
              href: null,
            },
            {
              icon: Clock,
              label: "Atendimento",
              value: "Sob agendamento",
              href: null,
            },
          ].map((c) => {
            const Icon = c.icon;
            const inner = (
              <>
                <span className="flex items-center justify-center w-11 h-11 rounded-[2px] border border-[var(--color-border-bright)] text-[var(--color-accent-bright)] mb-4">
                  <Icon className="w-5 h-5" strokeWidth={1.5} />
                </span>
                <span className="font-mono text-[0.6rem] tracking-[0.2em] uppercase text-[var(--color-text-faint)] block mb-1.5">
                  {c.label}
                </span>
                <span className="text-base text-[var(--color-text)]">{c.value}</span>
              </>
            );
            return (
              <motion.div
                key={c.label}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
                }}
                className="flex flex-col items-center text-center bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-6"
              >
                {c.href ? (
                  <a href={c.href} className="flex flex-col items-center hover:text-[var(--color-accent-bright)] transition-colors duration-300">
                    {inner}
                  </a>
                ) : (
                  inner
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
