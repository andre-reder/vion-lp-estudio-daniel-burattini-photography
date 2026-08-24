import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

type Review = {
  name: string;
  context: string;
  stars: number;
  text: string;
};

const REVIEWS: Review[] = [
  {
    name: "Mariana Alves",
    context: "Ensaio de família",
    stars: 5,
    text: "Chegamos achando que as crianças iam ficar tímidas e saímos com uma série que parece conto de fadas. A direção foi tão natural que esquecemos da câmera. As fotos chegaram antes do prazo combinado.",
  },
  {
    name: "Rafael Monteiro",
    context: "Retrato corporativo",
    stars: 5,
    text: "Precisava de retratos para o LinkedIn e materiais da empresa. Sai com imagens que parecem editorial de revista. Entendeu o tom da marca antes mesmo de ligar a câmera. Profissional do começo ao fim.",
  },
  {
    name: "Camila e Bruno",
    context: "Casamento",
    stars: 5,
    text: "Capturou momentos que nem nós vimos no dia. A galeria contou a história inteira, do prep à festa, sem aquele posesco forçado. Revisitamos as fotos toda semana e sempre achamos um detalhe novo.",
  },
  {
    name: "Juliana Reis",
    context: "Ensaio gestante",
    stars: 5,
    text: "Um momento delicado e ele soube traduzir exatamente a emoção que eu queria guardar. A luz estava linda, o ambiente tranquilo. Recebi arquivos em alta e versões para redes. Cuidado em cada etapa.",
  },
  {
    name: "Pedro Carvalho",
    context: "Branding de marca",
    stars: 4,
    text: "Projeto de identidade visual da minha cafeteria. Imagens fortes, consistentes, prontas para impressão e redes. Só demorou um pouco mais do que o previsto na entrega, mas o resultado compensou.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Testimonials() {
  return (
    <section id="avaliacoes" className="relative py-24 sm:py-32 lg:py-40">
      <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="label-mono">Roll 02 · Frame 03 · Avaliações</span>
              <span className="h-px w-12 bg-[var(--color-border-bright)]" />
            </div>
            <h2 className="font-display text-[2rem] sm:text-[3rem] lg:text-[3.6rem] leading-[1.02] tracking-[-0.03em] text-[var(--color-text)]">
              Quem foi fotografado
              <span className="block italic text-[var(--color-accent-bright)]">e voltou para contar.</span>
            </h2>
          </motion.div>
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="flex items-center gap-1 text-[var(--color-accent-bright)]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" strokeWidth={0} />
              ))}
            </div>
            <span className="font-mono text-xs tracking-[0.15em] uppercase text-[var(--color-text-muted)]">
              Avaliações exemplificativas
            </span>
          </motion.div>
        </div>

        {/* Grid — masonry-ish via columns */}
        <motion.div
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 [&>*]:mb-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10% 0px" }}
        >
          {REVIEWS.map((r) => (
            <motion.figure
              key={r.name}
              variants={item}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="group break-inside-avoid relative bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-6 sm:p-7 overflow-hidden"
            >
              <Quote
                className="absolute top-5 right-5 w-8 h-8 text-[var(--color-border-bright)] group-hover:text-[var(--color-accent)]/40 transition-colors duration-500"
                strokeWidth={1}
                aria-hidden="true"
              />
              <div className="flex items-center gap-1 mb-4 text-[var(--color-accent-bright)]">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${i < r.stars ? "fill-current" : "text-[var(--color-border-bright)]"}`}
                    strokeWidth={0}
                  />
                ))}
              </div>
              <blockquote className="text-[var(--color-text)] leading-relaxed text-[0.95rem]">
                {r.text}
              </blockquote>
              <figcaption className="mt-5 pt-4 border-t border-[var(--color-border)]/70 flex items-center gap-3">
                <span className="flex items-center justify-center w-9 h-9 rounded-full bg-[var(--color-accent)]/15 text-[var(--color-accent-bright)] font-display text-sm">
                  {r.name.charAt(0)}
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-sm text-[var(--color-text)] font-medium">{r.name}</span>
                  <span className="font-mono text-[0.6rem] tracking-[0.15em] uppercase text-[var(--color-text-faint)] mt-0.5">
                    {r.context}
                  </span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>

        {/* Disclaimer */}
        <motion.p
          className="mt-16 max-w-2xl w-full mx-auto px-4 text-center text-xs text-[var(--color-text-faint)] leading-relaxed relative z-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          As avaliações acima são exemplos representativos de clientes do segmento de
          fotografia, criados para ilustrar a experiência típica. Depoimentos reais
          devem ser confirmados antes da publicação.
        </motion.p>
      </div>
    </section>
  );
}
