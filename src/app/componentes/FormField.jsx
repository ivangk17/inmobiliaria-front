"use client";

import { useId } from "react";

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
  // Asocia label ↔ control y control ↔ mensaje de error para lectores de pantalla
  const id = useId();
  const errorId = `${id}-error`;
  const aria = error
    ? { "aria-invalid": true, "aria-describedby": errorId }
    : {};

  return (
    <div className={`space-y-1 ${containerClassName}`}>
      {label && type !== "checkbox" && (
        <label
          htmlFor={id}
          className="block font-body text-[11px] font-semibold uppercase tracking-wide text-[#78716c]"
        >
          {label}
        </label>
      )}

      {type === "select" ? (
        <select
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          className={`form-input ${className}`}
          required={required}
          {...aria}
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
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`form-input resize-none ${className}`}
          required={required}
          {...aria}
          {...props}
        />
      ) : type === "checkbox" ? (
        <label className="flex items-center gap-2 cursor-pointer" htmlFor={id}>
          <input
            id={id}
            type="checkbox"
            name={name}
            checked={value}
            onChange={onChange}
            className="h-4 w-4 rounded border-[#e7e0d5] accent-[#1a2e44]"
            {...aria}
            {...props}
          />
          {label && (
            <span className="font-body text-sm text-[#1c1917]">{label}</span>
          )}
        </label>
      ) : (
        <input
          id={id}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`form-input ${className}`}
          required={required}
          {...aria}
          {...props}
        />
      )}

      {error && (
        <p id={errorId} role="alert" className="font-body text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
