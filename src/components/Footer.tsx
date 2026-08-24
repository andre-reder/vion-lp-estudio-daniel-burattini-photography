import { motion } from "framer-motion";
import { Camera, MessageCircle, Phone, MapPin, Briefcase } from "lucide-react";

const WHATSAPP = "https://wa.me/5512981635089";
const FACEBOOK = "https://www.facebook.com/608047095916741";

const NAV = [
  { label: "Manifesto", href: "#manifesto" },
  { label: "Serviços", href: "#servicos" },
  { label: "Processo", href: "#processo" },
  { label: "Portfólio", href: "#portfolio" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Dúvidas", href: "#duvidas" },
  { label: "Contato", href: "#contato" },
];

export default function Footer() {
  return (
    <footer className="relative bg-[var(--color-canvas)] border-t border-[var(--color-border)] pt-16 sm:pt-20 pb-10 overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid md:grid-cols-12 gap-10 sm:gap-12">
          {/* Brand */}
          <motion.div
            className="md:col-span-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="flex items-center justify-center w-10 h-10 border border-[var(--color-border-bright)] rounded-[2px] text-[var(--color-accent-bright)]">
                <Camera className="w-5 h-5" strokeWidth={1.5} />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-lg text-[var(--color-text)] tracking-tight">
                  Estúdio Daniel Burattini
                </span>
                <span className="font-mono text-[0.55rem] tracking-[0.28em] uppercase text-[var(--color-text-muted)] mt-1">
                  Fotografia Autoral
                </span>
              </span>
            </div>
            <p className="text-sm text-[var(--color-text-muted)] leading-relaxed max-w-sm">
              Fotografia que transforma momentos em narrativa. Retratos, eventos e
              ensaios autorais com direção de luz e olhar editorial.
            </p>
          </motion.div>

          {/* Nav */}
          <motion.nav
            className="md:col-span-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, delay: 0.05 }}
            aria-label="Navegação do rodapé"
          >
            <p className="font-mono text-[0.6rem] tracking-[0.22em] uppercase text-[var(--color-text-faint)] mb-4">
              Índice
            </p>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2.5">
              {NAV.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-accent-bright)] transition-colors duration-300"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>

          {/* Contact */}
          <motion.div
            className="md:col-span-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="font-mono text-[0.6rem] tracking-[0.22em] uppercase text-[var(--color-text-faint)] mb-4">
              Contato
            </p>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-sm text-[var(--color-text)] hover:text-[var(--color-accent-bright)] transition-colors duration-300"
                >
                  <MessageCircle className="w-4 h-4 text-[var(--color-accent-bright)]" strokeWidth={1.5} />
                  WhatsApp · (12) 98163-5089
                </a>
              </li>
              <li>
                <a
                  href="tel:+5512981635089"
                  className="group flex items-center gap-3 text-sm text-[var(--color-text)] hover:text-[var(--color-accent-bright)] transition-colors duration-300"
                >
                  <Phone className="w-4 h-4 text-[var(--color-accent-bright)]" strokeWidth={1.5} />
                  Ligar diretamente
                </a>
              </li>
              <li>
                <a
                  href={FACEBOOK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-sm text-[var(--color-text)] hover:text-[var(--color-accent-bright)] transition-colors duration-300"
                >
                  <Briefcase className="w-4 h-4 text-[var(--color-accent-bright)]" strokeWidth={1.5} />
                  Facebook do estúdio
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-[var(--color-text-muted)]">
                <MapPin className="w-4 h-4 text-[var(--color-accent-bright)]" strokeWidth={1.5} />
                São José dos Campos · SP
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[0.6rem] tracking-[0.18em] uppercase text-[var(--color-text-faint)] text-center sm:text-left">
            © {new Date().getFullYear()} Estúdio Daniel Burattini · Fotografia
          </p>
          <p className="font-mono text-[0.6rem] tracking-[0.18em] uppercase text-[var(--color-text-faint)]">
            Proposta conceitual · não oficial
          </p>
        </div>
      </div>
    </footer>
  );
}
