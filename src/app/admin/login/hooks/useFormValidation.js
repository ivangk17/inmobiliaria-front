import { useState } from "react";
import { validateEmail, validatePassword } from "../utils/validation";

export const useFormValidation = () => {
  const [errors, setErrors] = useState({ email: "", password: "" });

  const validateField = (name, value) => {
    if (name === "email") {
      setErrors((prev) => ({ ...prev, email: validateEmail(value.trim()) }));
    } else if (name === "password") {
      setErrors((prev) => ({ ...prev, password: validatePassword(value) }));
    }
  };

  const validateForm = ({ email, password }) => {
    const emailError = validateEmail(email.trim());
    const passwordError = validatePassword(password);
    setErrors({ email: emailError, password: passwordError });
    return { email: emailError, password: passwordError };
  };

  return {
    errors,
    validateField,
    validateForm,
  };
};