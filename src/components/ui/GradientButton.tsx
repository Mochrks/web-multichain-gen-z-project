interface GradientButtonProps {
  label?: string;
  onClick: () => void;
  className?: string;
  type?: "button" | "submit";
}

const GradientButton = ({
  label = "Get Started",
  onClick,
  className = "",
  type = "button",
}: GradientButtonProps) => (
  <button
    type={type}
    onClick={onClick}
    className={`py-4 px-7 font-poppins font-semibold text-[16px] sm:text-[18px] text-primary bg-blue-gradient rounded-[10px] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_26px_rgba(0,246,255,0.45)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary cursor-pointer ${className}`}
  >
    {label}
  </button>
);

export default GradientButton;
