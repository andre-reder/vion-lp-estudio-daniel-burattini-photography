import { motion } from "framer-motion";
import { Aperture, Eye, Clock, Heart, Layers, ShieldCheck, type LucideIcon } from "lucide-react";

type Diff = {
  icon: LucideIcon;
  title: string;
  desc: string;
};

const DIFFS: Diff[] = [
  {
    icon: Eye,
    title: "Olhar editorial",
    desc: "Composição pensada para revistas e livros, não para álbum genérico. Cada quadro é planejado como uma página, não como um clique avulso.",
  },
  {
    icon: Aperture,
    title: "Direção de luz",
    desc: "Luz natural conduzida ou iluminação controlada no estúdio. A luz não é um acaso — é a matéria-prima que dá volume e emoção à imagem.",
  },
  {
    icon: Heart,
    title: "Escuta antes da câmera",
    desc: "Briefing real, com tempo para entender o que você quer registrar. Quem é fotografado chega confortável à sessão, não performando.",
  },
  {
    icon: Layers,
    title: "Curadoria honesta",
    desc: "Selecionamos as imagens que contam a história, não apenas as tecnicamente perfeitas. Você recebe uma série coesa, não um cardápio de opções.",
  },
  {
    icon: Clock,
    title: "Prazo combinado",
    desc: "A proposta define quando você recebe a galeria. Sem espera indefinida, sem promessa vaga. Transparência do primeiro contato à entrega.",
  },
  {
    icon: ShieldCheck,
    title: "Arquivos para sempre",
    desc: "Você recebe arquivos em alta resolução para impressão e versões otimizadas para redes. As imagens são suas — para guardar, imprimir e compartilhar.",
  },
];

export default function Differentials() {
  return (
    <section
      id="diferenciais"
      className="relative py-24 sm:py-32 lg:py-40 bg-[var(--color-surface)] border-y border-[var(--color-border)] overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-14 sm:mb-20">
          <motion.div
            className="flex items-center gap-3 mb-5"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="label-mono">Roll 02 · Frame 02 · Diferenciais</span>
            <span className="h-px w-12 bg-[var(--color-border-bright)]" />
          </motion.div>
          <motion.h2
            className="font-display text-[2rem] sm:text-[3rem] lg:text-[3.6rem] leading-[1.02] tracking-[-0.03em] text-[var(--color-text)]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            O que torna uma sessão
            <span className="block italic text-[var(--color-accent-bright)]">diferente de uma foto.</span>
          </motion.h2>
        </div>

        {/* Grid */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12 sm:gap-y-14"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10% 0px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
        >
          {DIFFS.map((d) => {
            const Icon = d.icon;
            return (
              <motion.div
                key={d.title}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
                }}
                className="group relative pl-0 sm:pl-6 border-l-0 sm:border-l border-[var(--color-border)] hover:border-[var(--color-accent)] transition-colors duration-500"
              >
                <span className="flex items-center justify-center w-10 h-10 mb-5 rounded-[2px] text-[var(--color-accent-bright)] group-hover:bg-[var(--color-accent)]/10 transition-colors duration-300">
                  <Icon className="w-6 h-6" strokeWidth={1.4} />
                </span>
                <h3 className="font-display text-xl sm:text-2xl text-[var(--color-text)] tracking-tight mb-3">
                  {d.title}
                </h3>
                <p className="text-sm text-[var(--color-text-muted)] leading-relaxed max-w-sm">
                  {d.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
