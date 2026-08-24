import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { DoorOpen, Coffee, Aperture, Sparkles, type LucideIcon } from "lucide-react";

type Moment = {
  num: string;
  icon: LucideIcon;
  title: string;
  desc: string;
  sense: string;
};

const MOMENTS: Moment[] = [
  {
    num: "01",
    icon: DoorOpen,
    title: "A chegada",
    desc: "Você entra no estúdio e o ritmo muda. Luz baixa, música ambiente, um café passado na hora. Antes da câmera, vem o tempo de se acomodar — sem pressa, sem pressão. O espaço foi pensado para que a primeira sensação seja de desacelerar.",
    sense: "Aroma · café fresco",
  },
  {
    num: "02",
    icon: Coffee,
    title: "A conversa",
    desc: "Sentamos juntos, revisamos referências e falamos sobre o que você quer registrar. É um bate-papo real, não um questionário. A partir dele definimos a paleta, o ritmo e os momentos-chave da sessão. A confiança se constrói aqui, palavra por palavra.",
    sense: "Som · conversa leve",
  },
  {
    num: "03",
    icon: Aperture,
    title: "Diante da lente",
    desc: "A câmera entra devagar. Direção de pose para quem precisa, liberdade para quem prefere. A luz é ajustada ao seu rosto, ao seu humor, ao seu corpo. Não existe ângulo mágico universal — existe o ângulo que serve para você, e a gente o encontra juntos.",
    sense: "Luz · ajuste fino",
  },
  {
    num: "04",
    icon: Sparkles,
    title: "A revelação",
    desc: "Dias depois, a galeria chega. Você abre no celular, no computador, e revisita a sessão com calma. Cada imagem foi selecionada e tratada para contar uma parte da história. O que era um momento passa a ser um objeto — pronto para guardar, imprimir e compartilhar.",
    sense: "Imagem · galeria curada",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Experiencia() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const glowX = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.12, 0]);

  return (
    <section
      id="experiencia"
      ref={ref}
      className="relative py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      {/* Parallax ambient glow */}
      <motion.div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[70vw] h-[50vw] rounded-full blur-3xl pointer-events-none"
        style={{
          x: reduce ? 0 : glowX,
          opacity: reduce ? 0.06 : glowOpacity,
          background: "radial-gradient(circle, var(--color-accent), transparent 60%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header — split layout */}
        <div className="grid md:grid-cols-12 gap-8 md:gap-12 mb-16 sm:mb-24 items-end">
          <motion.div
            className="md:col-span-7"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="label-mono">Roll 02 · Frame 03 · Experiência</span>
              <span className="h-px w-12 bg-[var(--color-border-bright)]" />
            </div>
            <h2 className="font-display text-[2rem] sm:text-[3rem] lg:text-[3.6rem] leading-[1.02] tracking-[-0.03em] text-[var(--color-text)]">
              O que se sente
              <span className="block italic text-[var(--color-accent-bright)]">entre o olhar e o clique.</span>
            </h2>
          </motion.div>
          <motion.p
            className="md:col-span-5 text-[var(--color-text-muted)] leading-relaxed text-base sm:text-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Uma sessão não começa no disparo — começa na porta. O estúdio é planejado
            para que você desacelere, respire e chegue à lente sem estar performando.
            Estes são os quatro tempos dessa experiência.
          </motion.p>
        </div>

        {/* Moments — alternating layout */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-8% 0px" }}
        >
          {MOMENTS.map((m, i) => {
            const Icon = m.icon;
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={m.num}
                variants={item}
                className="group relative grid md:grid-cols-2 gap-6 md:gap-12 lg:gap-20 mb-12 md:mb-16 last:mb-0"
              >
                {/* Number — large, faint, decorative */}
                <div
                  className={`absolute top-0 left-0 ${isLeft ? "md:text-right" : "md:left-auto md:right-0"} pointer-events-none select-none`}
                  aria-hidden="true"
                >
                  <span className="font-display text-[5rem] sm:text-[7rem] lg:text-[9rem] leading-none text-[var(--color-border)]/40 group-hover:text-[var(--color-accent)]/15 transition-colors duration-700">
                    {m.num}
                  </span>
                </div>

                {/* Content */}
                <div className={`relative z-10 pt-6 md:pt-8 ${isLeft ? "" : "md:order-2"}`}>
                  <div className={`flex items-center gap-4 mb-5 ${isLeft ? "md:justify-start" : "md:justify-start"}`}>
                    <span className="flex items-center justify-center w-12 h-12 rounded-[2px] border border-[var(--color-border-bright)] text-[var(--color-accent-bright)] group-hover:border-[var(--color-accent)] group-hover:bg-[var(--color-accent)]/10 transition-colors duration-300">
                      <Icon className="w-5 h-5" strokeWidth={1.5} />
                    </span>
                    <span className="font-mono text-[0.65rem] tracking-[0.22em] uppercase text-[var(--color-text-faint)]">
                      Tempo {m.num} / 04
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl text-[var(--color-text)] tracking-tight mb-4">
                    {m.title}
                  </h3>
                  <p className="text-[var(--color-text-muted)] leading-relaxed text-sm sm:text-base max-w-md">
                    {m.desc}
                  </p>
                  <div className="mt-5 inline-flex items-center gap-2 font-mono text-[0.6rem] tracking-[0.18em] uppercase text-[var(--color-accent-bright)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
                    {m.sense}
                  </div>
                </div>

                {/* Spacer */}
                <div className={isLeft ? "" : "md:order-1"} aria-hidden="true" />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Closing line */}
        <motion.div
          className="mt-16 sm:mt-20 max-w-3xl mx-auto w-full text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.7 }}
        >
          <div className="hairline w-24 mx-auto mb-6" />
          <p className="font-display text-lg sm:text-xl text-[var(--color-text)] leading-relaxed italic">
            A câmera é a última peça a chegar. Tudo o que vem antes é o que faz
            a diferença — e é o que você leva junto com as imagens.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
