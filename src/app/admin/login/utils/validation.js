export const validateEmail = (value) => {
  if (!value) {
    return "Email es requerido";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return "Email no es válido";
  }
  return "";
};

export const validatePassword = (value) => {
  if (!value) {
    return "Contraseña es requerida";
  } else if (value.length < 6) {
    return "La contraseña debe tener al menos 6 caracteres";
  }
  return "";
};