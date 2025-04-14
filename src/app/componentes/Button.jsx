export default function Button({
  children,
  onClick,
  disabled = false,
  className = "",
  variant = "primary",
  size = "default",
  ...props
}) {
  const baseStyles = "rounded-lg text-white transition focus:outline-none";
  const variantStyles = {
    primary: "bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400",
    secondary: "bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:bg-gray-200",
    danger: "bg-red-600 hover:bg-red-700 disabled:bg-red-400",
    success: "bg-green-600 hover:bg-green-700 disabled:bg-green-400",
    warning: "bg-yellow-600 hover:bg-yellow-700 disabled:bg-yellow-400",
    blue: "bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400",
  };
  const sizeStyles = {
    default: "px-4 py-2",
    small: "p-1 text-xs",
    xsmall: "p-0.5 text-[8px]", // Reducir aún más el tamaño del texto
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}