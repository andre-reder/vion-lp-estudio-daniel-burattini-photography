import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, MessageCircle, Camera } from "lucide-react";

const LINKS = [
  { label: "Manifesto", href: "#manifesto" },
  { label: "Serviços", href: "#servicos" },
  { label: "Processo", href: "#processo" },
  { label: "Portfólio", href: "#portfolio" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Dúvidas", href: "#duvidas" },
];

const WHATSAPP = "https://wa.me/5512981635089";

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const m = window.matchMedia(query);
    setMatches(m.matches);
    const handler = (e: MediaQueryListEvent) => setMatches(e.matches);
    m.addEventListener("change", handler);
    return () => m.removeEventListener("change", handler);
  }, [query]);
  return matches;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const isDesktop = useMediaQuery("(min-width: 768px)");

  useMotionValueEvent(scrollY, "change", (v) => {
    setScrolled(v > 40);
  });

  // Lock scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <motion.header
        className="sticky top-0 z-[60] w-full"
        initial={false}
        animate={{
          backgroundColor: scrolled ? "rgba(14,11,8,0.85)" : "rgba(14,11,8,0.35)",
          borderBottomColor: scrolled ? "rgba(58,48,34,0.6)" : "rgba(42,34,24,0.25)",
        }}
        transition={{ duration: 0.4 }}
        style={{
          borderBottomWidth: "1px",
          borderBottomStyle: "solid",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
        }}
      >
        <nav aria-label="Navegação principal" className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-[5.25rem] flex items-center justify-between">
          {/* Logo / frame mark */}
          <a href="#topo" className="group flex items-center gap-3" aria-label="Estúdio Daniel Burattini — início">
            <span className="flex items-center justify-center w-9 h-9 border border-[var(--color-border-bright)] rounded-[2px] text-[var(--color-accent-bright)] group-hover:border-[var(--color-accent)] transition-colors duration-300">
              <Camera className="w-4 h-4" strokeWidth={1.5} />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[1.05rem] text-[var(--color-text)] tracking-tight">
                Daniel Burattini
              </span>
              <span className="font-mono text-[0.55rem] tracking-[0.28em] uppercase text-[var(--color-text-muted)] mt-1">
                Estúdio · Fotografia
              </span>
            </span>
          </a>

          {/* Desktop links */}
          {isDesktop && (
            <ul className="flex items-center gap-5">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="group relative text-sm text-[var(--color-text)]/85 hover:text-[var(--color-text)] transition-colors duration-300 py-1"
                  >
                    {l.label}
                    <span className="absolute left-0 -bottom-0.5 h-px w-full origin-left scale-x-0 bg-[var(--color-accent-bright)] transition-transform duration-300 ease-out group-hover:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>
          )}

          {/* Desktop CTA */}
          {isDesktop && (
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[var(--radius-control)] bg-[var(--color-accent)] hover:bg-[var(--color-accent-bright)] text-[var(--color-accent-contrast)] font-medium text-sm px-5 py-2.5 transition-colors duration-300"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={2} />
              Agendar sessão
            </a>
          )}

          {/* Mobile toggle */}
          {!isDesktop && (
            <button
              className="flex items-center justify-center w-10 h-10 text-[var(--color-text)]"
              onClick={() => setOpen(true)}
              aria-label="Abrir menu"
              aria-expanded={open}
            >
              <Menu className="w-6 h-6" strokeWidth={1.5} />
            </button>
          )}
        </nav>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[80]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="absolute right-0 top-0 h-full w-[86%] max-w-sm bg-[var(--color-surface)] border-l border-[var(--color-border)] flex flex-col"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
            >
              <div className="flex items-center justify-between px-6 h-[5.25rem] border-b border-[var(--color-border)]">
                <span className="font-mono text-[0.6rem] tracking-[0.28em] uppercase text-[var(--color-text-muted)]">
                  Menu · Índice
                </span>
                <button
                  className="flex items-center justify-center w-10 h-10 text-[var(--color-text)]"
                  onClick={() => setOpen(false)}
                  aria-label="Fechar menu"
                >
                  <X className="w-6 h-6" strokeWidth={1.5} />
                </button>
              </div>

              <ul className="flex flex-col px-6 py-6 gap-1 overflow-y-auto">
                {LINKS.map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05 }}
                  >
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-4 py-4 border-b border-[var(--color-border)]/60 group"
                    >
                      <span className="font-mono text-[0.6rem] text-[var(--color-text-faint)] tracking-widest">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-2xl text-[var(--color-text)] group-hover:text-[var(--color-accent-bright)] transition-colors duration-300">
                        {l.label}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-auto px-6 pb-8 pt-6 border-t border-[var(--color-border)]">
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 w-full rounded-[var(--radius-control)] bg-[var(--color-accent)] text-[var(--color-accent-contrast)] font-medium px-5 py-3.5"
                >
                  <MessageCircle className="w-5 h-5" strokeWidth={2} />
                  Agendar pelo WhatsApp
                </a>
                <p className="mt-4 text-center font-mono text-[0.6rem] tracking-[0.2em] uppercase text-[var(--color-text-faint)]">
                  São José dos Campos · SP
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
