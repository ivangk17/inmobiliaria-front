import { useEffect, useRef } from "react";

// Sincroniza un <dialog> nativo con el estado `isOpen` del padre.
// showModal() ya da foco atrapado, fondo inerte, Escape y devolución del foco
// al cerrar. Si el navegador lo cierra (Escape / gesto atrás), avisamos al padre.
export function useDialog(isOpen, onClose) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const onDialogClose = () => {
    if (isOpen) onClose();
  };

  return [ref, onDialogClose];
}
