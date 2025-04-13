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
    const baseInputStyles = "w-full mt-1 p-2 border rounded-lg text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-colors duration-200";
  
    return (
      <div className={`space-y-1 ${containerClassName}`}>
        {label && (
          <label className="block text-sm font-medium text-gray-700">{label}</label>
        )}
        {type === "select" ? (
          <select
            name={name}
            value={value}
            onChange={onChange}
            className={`${baseInputStyles} ${className}`}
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
            className={`${baseInputStyles} ${className}`}
            required={required}
            {...props}
          />
        ) : type === "checkbox" ? (
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              name={name}
              checked={value}
              onChange={onChange}
              className="size-5 rounded border-gray-300"
              {...props}
            />
            {label && (
              <span className="text-sm font-medium text-gray-700">{label}</span>
            )}
          </div>
        ) : (
          <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className={`${baseInputStyles} ${className}`}
            required={required}
            {...props}
          />
        )}
        {error && <p className="text-red-600 text-sm">{error}</p>}
      </div>
    );
  }