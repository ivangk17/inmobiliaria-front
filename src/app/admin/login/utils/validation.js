export const validateEmail = (value) => {
    if (!value) {
      return "Email es requerido";
    } else if (!/\S+@\S+\.\S+/.test(value)) {
      return "Email no es válido";
    }
    return "";
  };
  
  export const validatePassword = (value) => {
    if (!value) {
      return "Contraseña es requerida";
    } else if (value.length < 6) { // Ajusté el mínimo a 6 caracteres para que coincida con el mensaje
      return "La contraseña debe tener al menos 6 caracteres";
    }
    return "";
  };