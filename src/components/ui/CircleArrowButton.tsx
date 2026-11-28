import { ArrowLeft, ArrowRight } from "lucide-react";

interface CircleArrowButtonProps {
  direction: "left" | "right";
  variant: "outline" | "solid";
  onClick: () => void;
  ariaLabel: string;
  className?: string;
}

const CircleArrowButton = ({
  direction,
  variant,
  onClick,
  ariaLabel,
  className = "",
}: CircleArrowButtonProps) => {
  const Icon = direction === "left" ? ArrowLeft : ArrowRight;

  const variantClasses =
    variant === "solid"
      ? "bg-white text-primary border-2 border-white hover:bg-secondary hover:border-secondary hover:shadow-[0_0_20px_rgba(0,246,255,0.45)]"
      : "bg-transparent text-white border-2 border-white hover:border-secondary hover:text-secondary hover:bg-secondary/10 hover:shadow-[0_0_20px_rgba(0,246,255,0.3)]";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-primary cursor-pointer ${variantClasses} ${className}`}
    >
      <Icon className="w-5 h-5" strokeWidth={2.5} aria-hidden="true" />
    </button>
  );
};

export default CircleArrowButton;
