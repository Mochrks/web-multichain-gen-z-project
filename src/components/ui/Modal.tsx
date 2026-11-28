import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

const Modal = ({ isOpen, onClose, title, subtitle, children }: ModalProps) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-heading"
          data-lenis-prevent
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-[560px] max-h-[90vh] overflow-y-auto rounded-2xl bg-[#1a0b2c]/95 border border-secondary/35 shadow-[0_24px_80px_rgba(0,246,255,0.2)] p-6 sm:p-8 text-white"
          >
            {/* Subtle top glow */}
            <div className="pointer-events-none absolute -top-20 -right-20 w-48 h-48 rounded-full bg-p1nk/25 blur-3xl" />

            <div className="relative flex items-start justify-between gap-4 pb-5 border-b border-white/10">
              <div>
                <h3
                  id="modal-heading"
                  className="font-poppins font-semibold text-[22px] sm:text-[26px] leading-tight text-white"
                >
                  {title}
                </h3>
                {subtitle && (
                  <p className="font-poppins text-[14px] text-dimWhite mt-1">{subtitle}</p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="shrink-0 w-9 h-9 rounded-full bg-white/10 hover:bg-secondary/20 border border-white/15 hover:border-secondary/50 flex items-center justify-center text-white hover:text-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative pt-6">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
