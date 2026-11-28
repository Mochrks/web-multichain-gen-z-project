import { ChevronRight } from "lucide-react";

interface SplitOutlineButtonProps {
  label: string;
  onClick: () => void;
  className?: string;
}

const SplitOutlineButton = ({ label, onClick, className = "" }: SplitOutlineButtonProps) => (
  <button
    type="button"
    onClick={onClick}
    className={`group inline-flex items-stretch bg-transparent border-2 border-white rounded-tl-[10px] rounded-tr-none rounded-br-none rounded-bl-none text-white font-poppins font-medium text-[16px] sm:text-[18px] tracking-wide transition-all duration-300 hover:border-secondary hover:bg-secondary/10 hover:shadow-[0_0_24px_rgba(0,246,255,0.35)] hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-primary cursor-pointer ${className}`}
  >
    <span className="px-6 sm:px-8 py-3.5 sm:py-4 flex items-center justify-center whitespace-nowrap">
      {label}
    </span>
    <span className="border-l-2 border-white group-hover:border-secondary px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-center transition-colors duration-300">
      <ChevronRight
        className="w-5 h-5 text-white group-hover:text-secondary group-hover:translate-x-0.5 transition-all duration-300"
        strokeWidth={2.5}
        aria-hidden="true"
      />
    </span>
  </button>
);

export default SplitOutlineButton;
