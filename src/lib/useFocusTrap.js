import { useEffect, useRef } from "react";

const FOCUSABLES =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Mientras el diálogo está abierto: bloquea el scroll del fondo, mantiene el
// foco adentro (Tab y Shift+Tab circulan), cierra con Escape y al cerrar
// devuelve el foco al elemento que lo abrió.
// `onClose` se lee desde un ref para que el efecto no se reinicie en cada
// render del padre (si no, el foco se reasignaría solo).
export function useFocusTrap(isOpen, onClose, contenedorRef) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;

    const abridor = document.activeElement;
    const contenedor = contenedorRef.current;
    const visibles = () =>
      [...(contenedor?.querySelectorAll(FOCUSABLES) ?? [])].filter(
        (el) => el.offsetParent !== null
      );

    (visibles()[0] ?? contenedor)?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        onCloseRef.current?.();
        return;
      }
      if (e.key !== "Tab") return;

      const lista = visibles();
      if (lista.length === 0) {
        e.preventDefault();
        return;
      }
      const primero = lista[0];
      const ultimo = lista[lista.length - 1];

      if (e.shiftKey && document.activeElement === primero) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault();
        primero.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const overflowPrevio = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = overflowPrevio;
      abridor?.focus?.();
    };
  }, [isOpen, contenedorRef]);
}
