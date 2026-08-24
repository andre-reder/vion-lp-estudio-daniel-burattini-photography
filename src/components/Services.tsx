import { motion } from "framer-motion";
import { User, Users, Building2, Heart, Cake, Camera, type LucideIcon } from "lucide-react";

type Service = {
  num: string;
  icon: LucideIcon;
  title: string;
  desc: string;
  tag: string;
};

const SERVICES: Service[] = [
  {
    num: "01",
    icon: User,
    title: "Retrato Autoral",
    desc: "Ensaios individuais que valorizam personalidade e formato facial. Trabalhamos direção de pose, luz contínua ou natural e um roteiro leve para quem não está acostumado a câmera. O resultado é uma série de imagens que parecem você — no seu melhor, sem parecerem ensaiadas.",
    tag: "Estúdio ou externa",
  },
  {
    num: "02",
    icon: Users,
    title: "Família & Casal",
    desc: "Sessões que registram a relação entre pessoas que se importam umas com as outras. Ambiente descontraído, sem pressa, com orientação para que crianças, idosos e animais de estimação se sintam à vontade. Imagens para guardar, imprimir e revisitar por décadas.",
    tag: "Até 6 pessoas",
  },
  {
    num: "03",
    icon: Heart,
    title: "Casamentos & Eventos",
    desc: "Cobertura completa de cerimônias e celebrações com abordagem documental. Capturamos os momentos combinados e aqueles que ninguém planejou — o olhar, a risada, o detalhe que só quem estava presente viu. Entrega em galeria online curada e arquivos em alta resolução.",
    tag: "Pré-evento até a festa",
  },
  {
    num: "04",
    icon: Building2,
    title: "Corporativo & Branding",
    desc: "Fotografia para empresas, executivos e marcas que precisam de uma identidade visual consistente. Retratos profissionais para LinkedIn e materiais institucionais, imagens de ambiente e produtos, e ensaios de equipe que comunicam cultura. Linguagem alinhada ao posicionamento da marca.",
    tag: "In loco ou estúdio",
  },
  {
    num: "05",
    icon: Cake,
    title: "Ensaios Especiais",
    desc: "Gestantes, newborn, aniversários, bodas e marcos pessoais. Cada momento tem uma leitura própria e merece tratamento dedicado. Cenário, paleta e ritmo são planejados juntos, para que a sessão reflita a emoção real da ocasião — não um modelo genérico de álbum.",
    tag: "Sob agendamento",
  },
  {
    num: "06",
    icon: Camera,
    title: "Direção Criativa",
    desc: "Para quem quer ir além do ensaio tradicional: conceito, referências, paleta, local e edição assinados como um projeto autoral. Indicado para portfólios, campanhas pessoais, livros de mesa e presentes que viram objetos de decoração. A imagem como peça de design.",
    tag: "Projeto sob medida",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Services() {
  return (
    <section id="servicos" className="relative py-24 sm:py-32 lg:py-40">
      <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid md:grid-cols-12 gap-8 mb-14 sm:mb-20 items-end">
          <motion.div
            className="md:col-span-7"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="label-mono">Roll 01 · Frame 03 · Serviços</span>
              <span className="h-px w-12 bg-[var(--color-border-bright)]" />
            </div>
            <h2 className="font-display text-[2rem] sm:text-[3rem] lg:text-[3.6rem] leading-[1.02] tracking-[-0.03em] text-[var(--color-text)]">
              Seis maneiras de
              <span className="block italic text-[var(--color-accent-bright)]">transformar luz em memória.</span>
            </h2>
          </motion.div>
          <motion.p
            className="md:col-span-5 text-[var(--color-text-muted)] leading-relaxed text-base sm:text-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Cada serviço é uma entrada diferente para a mesma oficina: a de construir
            imagens com intenção. Escolha pelo momento — o resto a gente desenha juntos.
          </motion.p>
        </div>

        {/* Grid */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10% 0px" }}
        >
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <motion.article
                key={s.num}
                variants={item}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group relative flex flex-col h-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-6 sm:p-7 overflow-hidden"
              >
                {/* Hover glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle at top right, rgba(217,119,6,0.10), transparent 60%)",
                  }}
                  aria-hidden="true"
                />

                <div className="relative z-10 flex flex-col h-full">
                  {/* Top row */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="flex items-center justify-center w-11 h-11 rounded-[2px] border border-[var(--color-border-bright)] text-[var(--color-accent-bright)] group-hover:border-[var(--color-accent)] group-hover:bg-[var(--color-accent)]/10 transition-colors duration-300">
                      <Icon className="w-5 h-5" strokeWidth={1.5} />
                    </span>
                    <span className="font-mono text-[0.7rem] tracking-[0.2em] text-[var(--color-text-faint)]">
                      {s.num}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-xl sm:text-2xl text-[var(--color-text)] tracking-tight mb-3">
                    {s.title}
                  </h3>

                  {/* Description */}
                  <p className="flex-1 text-sm text-[var(--color-text-muted)] leading-relaxed">
                    {s.desc}
                  </p>

                  {/* Tag */}
                  <div className="mt-6 pt-4 border-t border-[var(--color-border)]/70">
                    <span className="inline-flex items-center gap-2 self-start font-mono text-[0.6rem] tracking-[0.18em] uppercase text-[var(--color-text-muted)]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
                      {s.tag}
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Footnote */}
        <motion.p
          className="mt-16 max-w-2xl w-full mx-auto px-4 text-center text-sm text-[var(--color-text-faint)] leading-relaxed relative z-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Não encontrou o formato que imaginava? A maioria dos projetos é híbrida.
          Conte sua ideia no WhatsApp e montamos uma proposta sob medida.
        </motion.p>
      </div>
    </section>
  );
}
