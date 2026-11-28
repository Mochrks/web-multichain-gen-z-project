import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  maxWidthClass?: string;
  children: ReactNode;
}

const Modal = ({
  isOpen,
  onClose,
  title,
  subtitle,
  maxWidthClass = "max-w-2xl",
  children,
}: ModalProps) => {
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
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-heading"
          data-lenis-prevent
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", stiffness: 290, damping: 26 }}
            onClick={(event) => event.stopPropagation()}
            className={`relative w-full ${maxWidthClass} max-h-[90vh] flex flex-col overflow-hidden rounded-3xl bg-[#150825]/95 backdrop-blur-xl border border-secondary/35 shadow-[0_28px_90px_rgba(0,246,255,0.22)] text-white`}
          >
            {/* Top vibrant cyan-to-pink accent hairline */}
            <div
              aria-hidden="true"
              className="h-[2px] w-full shrink-0 bg-gradient-to-r from-secondary via-p1nk to-secondary"
            />

            {/* Clipped ambient glow layer (eliminates horizontal scrollbars completely) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl"
            >
              <div className="absolute -top-24 -right-24 w-60 h-60 rounded-full bg-p1nk/25 blur-[90px]" />
              <div className="absolute -bottom-24 -left-24 w-60 h-60 rounded-full bg-secondary/20 blur-[90px]" />
            </div>

            {/* Header */}
            <div className="relative z-10 flex items-start justify-between gap-4 px-6 sm:px-8 pt-6 pb-5 border-b border-white/10 shrink-0">
              <div className="min-w-0">
                <h3
                  id="modal-heading"
                  className="font-poppins font-bold text-[22px] sm:text-[26px] leading-tight text-white"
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
                className="shrink-0 w-10 h-10 rounded-full bg-white/[0.08] hover:bg-secondary/20 border border-white/15 hover:border-secondary/60 flex items-center justify-center text-white hover:text-secondary hover:rotate-90 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body (strictly no horizontal scroll) */}
            <div className="relative z-10 overflow-y-auto overflow-x-hidden px-6 sm:px-8 py-6">
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
