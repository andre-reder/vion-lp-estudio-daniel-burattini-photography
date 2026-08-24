import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const FAQS = [
  {
    q: "Como faço para agendar uma sessão?",
    a: "O primeiro passo é uma conversa pelo WhatsApp. Entendemos o tipo de ensaio, a ocasião, o número de pessoas e a data desejada. A partir daí enviamos uma proposta com escopo, prazos e investimento. O agendamento só é confirmado após o alinhamento de todos os detalhes.",
  },
  {
    q: "Quanto tempo leva para receber as fotos?",
    a: "O prazo varia conforme o formato do projeto: ensaios individuais costumam ter entrega mais rápida, enquanto casamentos e projetos de branding exigem mais tempo de curadoria. O prazo exato fica definido na proposta, antes da sessão acontecer — você sabe desde o início quando vai receber a galeria.",
  },
  {
    q: "A sessão é no estúdio ou em local externo?",
    a: "Os dois são possíveis. Retratos e ensaios corporativos podem acontecer no estúdio, com luz controlada. Famílias, casais, casamentos e projetos autorais frequentemente rolam em externa — parques, urbano, casa do cliente ou ambiente da marca. A escolha faz parte do briefing.",
  },
  {
    q: "Quais formas de pagamento são aceitas?",
    a: "Trabalhamos com as formas de pagamento habituais do segmento, combinadas no momento da proposta. Geralmente há um sinal para reserva de data e o complemento na entrega. Os detalhes são sempre transparentes e formalizados antes de qualquer compromisso.",
  },
  {
    q: "Recebo os arquivos em alta resolução?",
    a: "Sim. A entrega inclui arquivos em alta resolução para impressão e versões otimizadas para redes sociais. As imagens são suas para guardar, imprimir e compartilhar. A galeria online fica disponível para acesso e download por um período combinado.",
  },
  {
    q: "Atende cidades fora de São José dos Campos?",
    a: "Sim, mediante disponibilidade e logística. Ensaios em outras cidades da região podem ter um acréscimo de deslocamento, definido na proposta. Para eventos e casamentos, a cobertura em outras cidades é comum — basta combinar com antecedência.",
  },
  {
    q: "E se o dia da sessão chover?",
    a: "Em externas, acompanhamos a previsão nos dias anteriores. Se o clima comprometer a luz combinada, remarcamos sem custo adicional, em data próxima com disponibilidade. Para sessões de estúdio, a chuva não interfere — a luz é controlada.",
  },
];

function FaqItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="border-b border-[var(--color-border)]"
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="group w-full flex items-center justify-between gap-6 py-6 text-left"
        aria-expanded={open}
      >
        <span className="flex items-baseline gap-4">
          <span className="font-mono text-[0.65rem] tracking-[0.2em] text-[var(--color-text-faint)] mt-1">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="font-display text-lg sm:text-xl text-[var(--color-text)] group-hover:text-[var(--color-accent-bright)] transition-colors duration-300">
            {q}
          </span>
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full border border-[var(--color-border-bright)] text-[var(--color-accent-bright)]"
        >
          <Plus className="w-4 h-4" strokeWidth={1.5} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 pl-10 pr-12 text-[var(--color-text-muted)] leading-relaxed text-sm sm:text-base">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Faq() {
  return (
    <section
      id="duvidas"
      className="relative py-24 sm:py-32 lg:py-40 bg-[var(--color-surface)] border-y border-[var(--color-border)]"
    >
      <div className="w-full max-w-4xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center mb-12 sm:mb-16 w-full">
          <motion.div
            className="flex items-center justify-center gap-3 mb-5"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="h-px w-10 bg-[var(--color-border-bright)]" />
            <span className="label-mono">Roll 02 · Frame 04 · Dúvidas</span>
            <span className="h-px w-10 bg-[var(--color-border-bright)]" />
          </motion.div>
          <motion.h2
            className="font-display text-[2rem] sm:text-[3rem] lg:text-[3.6rem] leading-[1.02] tracking-[-0.03em] text-[var(--color-text)]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            Perguntas que aparecem
            <span className="block italic text-[var(--color-accent-bright)]">antes do primeiro clique.</span>
          </motion.h2>
        </div>

        <div className="border-t border-[var(--color-border)]">
          {FAQS.map((f, i) => (
            <FaqItem key={f.q} q={f.q} a={f.a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
