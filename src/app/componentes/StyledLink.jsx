import Link from "next/link";

export default function StyledLink({ href, children, className = "", variant = "primary", ...props }) {
  const base = "inline-flex items-center justify-center font-body font-medium rounded transition";

  const variants = {
    primary:   "bg-[#1a2e44] text-white hover:bg-[#0f1e2e]",
    secondary: "bg-transparent text-[#1a2e44] border border-[#c8bfb2] hover:border-[#1a2e44]",
    blue:      "bg-[#1a2e44] text-white hover:bg-[#0f1e2e]",
  };

  return (
    <Link
      href={href}
      className={`${base} ${variants[variant] ?? variants.primary} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}
