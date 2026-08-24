import { motion } from "framer-motion";
import { MessageCircle, Search, Camera, Image, Send } from "lucide-react";

const STEPS = [
  {
    num: "01",
    icon: MessageCircle,
    title: "Conversa inicial",
    desc: "Você conta a história, o motivo e o que espera das imagens. Acolhemos referências, dúvidas e ideias soltas. É aqui que definimos formato, local e linguagem visual da sessão.",
    meta: "WhatsApp · 15 a 30 min",
  },
  {
    num: "02",
    icon: Search,
    title: "Briefing & direção",
    desc: "Montamos um roteiro leve: paleta, ambientes, momentos-chave e estilo de edição. Você recebe uma proposta clara com escopo, prazos e investimento antes de qualquer clique.",
    meta: "Pré-produção",
  },
  {
    num: "03",
    icon: Camera,
    title: "A sessão",
    desc: "No dia combinado, a câmera entra depois da conversa. Direção de pose para quem precisa, liberdade para quem prefere. A luz é conduzida — natural no externa, controlada no estúdio.",
    meta: "Duração variável",
  },
  {
    num: "04",
    icon: Image,
    title: "Curadoria & edição",
    desc: "Selecionamos as imagens que contam a história melhor, não apenas as tecnicamente perfeitas. A edição segue a paleta combinada, com tratamento consistente em toda a série.",
    meta: "Prazo na proposta",
  },
  {
    num: "05",
    icon: Send,
    title: "Entrega",
    desc: "Galeria online privada para visualizar, favoritar e compartilhar. Arquivos em alta resolução para impressão e versões otimizadas para redes. Pronto para guardar e revisitar.",
    meta: "Galeria + download",
  },
];

export default function Process() {
  return (
    <section
      id="processo"
      className="relative py-24 sm:py-32 lg:py-40 bg-[var(--color-surface)] border-y border-[var(--color-border)] overflow-hidden"
    >
      {/* Decorative vertical line */}
      <div
        className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[var(--color-border-bright)] to-transparent hidden lg:block"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16 sm:mb-24 max-w-3xl mx-auto w-full">
          <motion.div
            className="flex items-center justify-center gap-3 mb-5"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="h-px w-10 bg-[var(--color-border-bright)]" />
            <span className="label-mono">Roll 01 · Frame 04 · Processo</span>
            <span className="h-px w-10 bg-[var(--color-border-bright)]" />
          </motion.div>
          <motion.h2
            className="font-display text-[2rem] sm:text-[3rem] lg:text-[3.6rem] leading-[1.02] tracking-[-0.03em] text-[var(--color-text)]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            Da primeira mensagem
            <span className="block italic text-[var(--color-accent-bright)]">à galeria entregue.</span>
          </motion.h2>
          <motion.p
            className="mt-6 text-[var(--color-text-muted)] leading-relaxed text-base sm:text-lg w-full"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Um caminho simples e transparente. Você sempre sabe em qual etapa está
            e o que vem depois — sem surpresas, sem espera sem sentido.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="relative">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={step.num}
                className="relative grid lg:grid-cols-2 gap-6 lg:gap-16 mb-12 lg:mb-20 last:mb-0"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-12% 0px" }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Node on the center line (desktop) */}
                <div
                  className="absolute left-1/2 top-2 -translate-x-1/2 hidden lg:flex items-center justify-center w-4 h-4 rounded-full bg-[var(--color-accent)] ring-4 ring-[var(--color-surface)] z-10"
                  aria-hidden="true"
                />

                {/* Content — alternate sides on desktop */}
                <div className={isLeft ? "lg:pr-16 lg:text-right" : "lg:order-2 lg:pl-16"}>
                  <div className={`flex items-center gap-4 mb-4 ${isLeft ? "lg:justify-end" : ""}`}>
                    {!isLeft && (
                      <span className="flex items-center justify-center w-12 h-12 rounded-[2px] border border-[var(--color-border-bright)] text-[var(--color-accent-bright)]">
                        <Icon className="w-5 h-5" strokeWidth={1.5} />
                      </span>
                    )}
                    <span className="font-display text-5xl sm:text-6xl text-[var(--color-border-bright)] leading-none">
                      {step.num}
                    </span>
                    {isLeft && (
                      <span className="flex items-center justify-center w-12 h-12 rounded-[2px] border border-[var(--color-border-bright)] text-[var(--color-accent-bright)]">
                        <Icon className="w-5 h-5" strokeWidth={1.5} />
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl text-[var(--color-text)] tracking-tight mb-3">
                    {step.title}
                  </h3>
                  <p className="text-[var(--color-text-muted)] leading-relaxed">{step.desc}</p>
                  <p className={`mt-4 font-mono text-[0.6rem] tracking-[0.2em] uppercase text-[var(--color-accent-bright)] ${isLeft ? "lg:text-right" : ""}`}>
                    {step.meta}
                  </p>
                </div>
                {/* Spacer for the other column */}
                <div className={isLeft ? "lg:order-2" : ""} aria-hidden="true" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
