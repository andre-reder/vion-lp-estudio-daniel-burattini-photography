import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Info } from "lucide-react";

export default function ConceptBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      const dismissed = sessionStorage.getItem("lm_concept_dismissed");
      if (!dismissed) {
        // Small delay so it doesn't flash before page paints
        const t = setTimeout(() => setShow(true), 600);
        return () => clearTimeout(t);
      }
    } catch {
      setShow(true);
    }
  }, []);

  const close = () => {
    setShow(false);
    try {
      sessionStorage.setItem("lm_concept_dismissed", "1");
    } catch {
      // ignore
    }
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed bottom-4 right-4 z-[60] max-w-[320px]"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.96 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          role="status"
        >
          <div className="flex items-start gap-3 bg-[#1A130E]/95 backdrop-blur-sm border border-[var(--color-border-bright)] rounded-lg shadow-lg px-4 py-3.5">
            <Info className="flex-shrink-0 w-4 h-4 text-[var(--color-accent-bright)] mt-0.5" strokeWidth={1.5} />
            <p className="text-[0.7rem] leading-relaxed text-[#F4EFE6] flex-1">
              Proposta conceitual não oficial. Conteúdo e dados podem ser fictícios e
              devem ser confirmados antes da publicação.
            </p>
            <button
              onClick={close}
              className="flex-shrink-0 flex items-center justify-center w-5 h-5 text-[#F4EFE6]/70 hover:text-[#F4EFE6] transition-colors"
              aria-label="Fechar aviso"
            >
              <X className="w-4 h-4" strokeWidth={2} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
