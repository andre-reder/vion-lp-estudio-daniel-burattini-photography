import { motion } from "framer-motion";

const IMG =
  "https://images.pexels.com/photos/31948306/pexels-photo-31948306.jpeg?auto=compress&cs=tinysrgb&h=650&w=940";

type Frame = {
  num: string;
  label: string;
  treatment: string;
  aspect: string;
  span?: string;
};

const FRAMES: Frame[] = [
  {
    num: "F·01",
    label: "Luz natural · contraste médio",
    treatment: "grayscale(1) contrast(1.1) brightness(0.9)",
    aspect: "aspect-[4/5]",
    span: "col-span-2 sm:col-span-2 sm:row-span-2",
  },
  {
    num: "F·02",
    label: "Tonalidade quente",
    treatment: "sepia(0.4) saturate(1.2) contrast(1.05)",
    aspect: "aspect-square",
  },
  {
    num: "F·03",
    label: "Sombra densa",
    treatment: "brightness(0.7) contrast(1.2) saturate(0.8)",
    aspect: "aspect-square",
  },
  {
    num: "F·04",
    label: "P&B editorial",
    treatment: "grayscale(1) contrast(1.25) brightness(0.95)",
    aspect: "aspect-[4/3]",
  },
  {
    num: "F·05",
    label: "Duotone âmbar",
    treatment: "sepia(0.6) hue-rotate(-15deg) saturate(1.4) contrast(1.1)",
    aspect: "aspect-[4/3]",
  },
  {
    num: "F·06",
    label: "Alta chave",
    treatment: "brightness(1.15) contrast(0.9) saturate(0.9)",
    aspect: "aspect-square",
  },
];

export default function Gallery() {
  return (
    <section id="portfolio" className="relative py-24 sm:py-32 lg:py-40">
      <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="label-mono">Roll 02 · Frame 01 · Portfólio</span>
              <span className="h-px w-12 bg-[var(--color-border-bright)]" />
            </div>
            <h2 className="font-display text-[2rem] sm:text-[3rem] lg:text-[3.6rem] leading-[1.02] tracking-[-0.03em] text-[var(--color-text)]">
              A mesma cena,
              <span className="block italic text-[var(--color-accent-bright)]">seis leituras diferentes.</span>
            </h2>
          </motion.div>
          <motion.p
            className="max-w-sm text-[var(--color-text-muted)] leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Uma demonstração de como direção de luz e tratamento de edição transformam
            um único quadro em atmosferas completamente distintas.
          </motion.p>
        </div>

        {/* Contact-sheet grid */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 auto-rows-auto"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10% 0px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
        >
          {FRAMES.map((f) => (
            <motion.figure
              key={f.num}
              variants={{
                hidden: { opacity: 0, scale: 0.94 },
                show: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
              }}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className={`group relative ${f.aspect} ${f.span ?? ""} overflow-hidden rounded-[var(--radius-stage)] border border-[var(--color-border-bright)] bg-[var(--color-surface)]`}
            >
              <img
                src={IMG}
                alt={`Quadro ${f.num} — ${f.label}. Imagem de referência tratada para demonstrar estilo de edição.`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                style={{ filter: f.treatment }}
                loading="lazy"
              />
              {/* Frame number overlay */}
              <div className="absolute top-2 left-2 font-mono text-[0.55rem] tracking-[0.18em] uppercase text-[var(--color-text)] bg-black/50 backdrop-blur-sm px-2 py-1 rounded-[2px]">
                {f.num}
              </div>
              {/* Label on hover */}
              <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 to-transparent opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <p className="font-mono text-[0.6rem] tracking-[0.15em] uppercase text-[var(--color-text)]">
                  {f.label}
                </p>
              </div>
            </motion.figure>
          ))}
        </motion.div>
      </div>

      {/* Credit — sibling of grid container, separate */}
      <div className="w-full max-w-2xl mx-auto px-4 mt-16 relative z-10">
        <p className="text-center text-xs text-[var(--color-text-faint)] leading-relaxed">
          Imagem de referência de{" "}
          <a
            href="https://www.pexels.com/@antonella-carvajal-2805188"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--color-text-muted)] underline underline-offset-2 hover:text-[var(--color-accent-bright)] transition-colors"
          >
            Antonella Carvajal
          </a>{" "}
          via Pexels. As edições acima são demonstrações de tratamento — cada sessão
          recebe sua própria direção visual.
        </p>
      </div>
    </section>
  );
}
