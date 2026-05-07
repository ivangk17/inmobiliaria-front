export default function FormField({
  label,
  name,
  type = "text",
  value,
  onChange,
  options = [],
  placeholder = "",
  required = false,
  className = "",
  containerClassName = "",
  error,
  ...props
}) {
  return (
    <div className={`space-y-1 ${containerClassName}`}>
      {label && type !== "checkbox" && (
        <label className="block font-body text-[11px] font-semibold uppercase tracking-wide text-[#78716c]">
          {label}
        </label>
      )}

      {type === "select" ? (
        <select
          name={name}
          value={value}
          onChange={onChange}
          className={`form-input ${className}`}
          required={required}
          {...props}
        >
          {options.map(({ value: optValue, label: optLabel }) => (
            <option key={optValue} value={optValue}>
              {optLabel}
            </option>
          ))}
        </select>
      ) : type === "textarea" ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`form-input resize-none ${className}`}
          required={required}
          {...props}
        />
      ) : type === "checkbox" ? (
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            name={name}
            checked={value}
            onChange={onChange}
            className="h-4 w-4 rounded border-[#e7e0d5] accent-[#1a2e44]"
            {...props}
          />
          {label && (
            <span className="font-body text-sm text-[#1c1917]">{label}</span>
          )}
        </label>
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`form-input ${className}`}
          required={required}
          {...props}
        />
      )}

      {error && <p className="font-body text-xs text-red-600">{error}</p>}
    </div>
  );
}
