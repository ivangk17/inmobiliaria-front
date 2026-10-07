export default function Button({
  children,
  onClick,
  disabled = false,
  className = "",
  variant = "primary",
  size = "default",
  ...props
}) {
  const base = "inline-flex items-center justify-center font-body font-medium rounded transition focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:  "bg-[#1a2e44] text-white hover:bg-[#0f1e2e]",
    secondary: "bg-transparent text-[#1a2e44] border border-[#c8bfb2] hover:border-[#1a2e44] hover:bg-[#1a2e44]/[0.04]",
    danger:   "bg-[#b4452e] text-white hover:bg-[#9a3826]",
    success:  "bg-[#1f6fa8] text-white hover:bg-[#195a8a]",
    warning:  "bg-[#57534e] text-white hover:bg-[#44403c]",
    blue:     "bg-[#1f6fa8] text-white hover:bg-[#195a8a]",
  };

  const sizes = {
    default: "px-4 py-2 text-sm",
    small:   "px-3 py-1.5 text-xs",
    xsmall:  "px-2 py-0.5 text-[10px]",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant] ?? variants.primary} ${sizes[size] ?? sizes.default} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
