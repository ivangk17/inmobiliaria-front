import Link from "next/link";

export default function StyledLink({ href, children, className = "", variant = "primary", ...props }) {
  const baseStyles = "px-4 py-2 rounded-lg transition";
  const variantStyles = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700",
    secondary: "bg-gray-100 text-gray-700 hover:bg-gray-200",
    blue: "bg-blue-600 text-white hover:bg-blue-700",
  };

  return (
    <Link
      href={href}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}