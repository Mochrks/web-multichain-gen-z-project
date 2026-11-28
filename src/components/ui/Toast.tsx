import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Info, AlertTriangle, X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { hideToast } from "../../store/slices/uiSlice";

const Toast = () => {
  const dispatch = useAppDispatch();
  const { visible, message, type } = useAppSelector((state) => state.ui.toast);

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      dispatch(hideToast());
    }, 3500);

    return () => window.clearTimeout(timer);
  }, [visible, message, dispatch]);

  const Icon = type === "success" ? CheckCircle2 : type === "warning" ? AlertTriangle : Info;

  const accentBorder =
    type === "success"
      ? "border-secondary/50 text-secondary"
      : type === "warning"
        ? "border-p1nk/60 text-p1nk"
        : "border-white/30 text-secondary";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.22 }}
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 right-5 z-[120] max-w-[360px] flex items-center gap-3 px-4 py-3.5 rounded-xl bg-[#1a0b2c]/95 backdrop-blur-xl border shadow-[0_12px_40px_rgba(0,0,0,0.5)] ${accentBorder}`}
        >
          <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
          <p className="font-poppins text-[14px] text-white leading-snug flex-1">{message}</p>
          <button
            type="button"
            onClick={() => dispatch(hideToast())}
            aria-label="Dismiss notification"
            className="text-dimWhite hover:text-white transition-colors p-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;
