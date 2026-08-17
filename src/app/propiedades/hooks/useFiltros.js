import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { parseFiltros, filtrosToQuery } from "../utils/filtros";

// Campos de texto: se escriben en la URL con debounce para no disparar un fetch
// por tecla. El resto (checkboxes, select) escribe la URL de inmediato.
const CAMPOS_TEXTO = [
  "ubicacion",
  "superficieMin",
  "superficieMax",
  "precioMin",
  "precioMax",
];
const TEXTO_VACIO = Object.fromEntries(CAMPOS_TEXTO.map((campo) => [campo, ""]));
const DEBOUNCE_MS = 300;

const soloTexto = (filters) =>
  Object.fromEntries(CAMPOS_TEXTO.map((campo) => [campo, filters[campo]]));

const mismoTexto = (a, b) => CAMPOS_TEXTO.every((campo) => a[campo] === b[campo]);

export const useFiltros = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Única fuente de verdad: la URL. `filtersKey` cambia solo cuando cambia la
  // query real, así que `filters` mantiene identidad estable entre renders.
  const filtersKey = searchParams.toString();
  const filters = useMemo(() => parseFiltros(filtersKey), [filtersKey]);

  // Borrador local de los campos de texto: el input responde a cada tecla
  // aunque la URL todavía no se haya actualizado.
  const [borrador, setBorrador] = useState(() => soloTexto(filters));

  // Query que escribimos nosotros, para distinguir nuestra propia navegación
  // de una externa (atrás/adelante, link pegado) al resincronizar el borrador.
  const queryPropia = useRef(null);

  const aplicar = useCallback(
    (nuevos) => {
      const query = filtrosToQuery(nuevos);
      queryPropia.current = query;
      router.push(query ? `/propiedades?${query}` : "/propiedades", { scroll: false });
    },
    [router]
  );

  // Resincronizar el borrador solo si la URL cambió por fuera; si el cambio lo
  // provocó nuestro debounce, pisar el borrador borraría lo que se siga tipeando.
  useEffect(() => {
    if (filtersKey === queryPropia.current) return;
    setBorrador(soloTexto(parseFiltros(filtersKey)));
  }, [filtersKey]);

  // Debounce: escribe la URL 300 ms después de la última tecla.
  useEffect(() => {
    if (mismoTexto(borrador, filters)) return;
    const timeout = setTimeout(() => aplicar({ ...filters, ...borrador }), DEBOUNCE_MS);
    return () => clearTimeout(timeout);
  }, [borrador, filters, aplicar]);

  const alternar = (campo) => (valor) => {
    const actuales = filters[campo] || [];
    const nuevos = actuales.includes(valor)
      ? actuales.filter((v) => v !== valor)
      : [...actuales, valor];
    aplicar({ ...filters, [campo]: nuevos });
  };

  const escribirTexto = (campo) => (e) => {
    const { value } = e.target;
    if ((campo === "precioMin" || campo === "precioMax") && Number(value) < 0) return;
    setBorrador((prev) => ({ ...prev, [campo]: value }));
  };

  const clearFilters = () => {
    setBorrador(TEXTO_VACIO);
    aplicar(parseFiltros(""));
  };

  return {
    // Para pedir datos y para los textos derivados: siempre lo que dice la URL.
    filters,
    filtersKey,
    // Para pintar los inputs: la URL con el borrador de texto encima.
    filtersUI: { ...filters, ...borrador },
    handleTipoChange: (valor) => aplicar({ ...filters, tipo: valor }),
    handleHabitacionesChange: alternar("habitaciones"),
    handleBanosChange: alternar("banos"),
    handleTipoOperacionChange: alternar("tipoOperacion"),
    handleUbicacionChange: escribirTexto("ubicacion"),
    handleSuperficieMinChange: escribirTexto("superficieMin"),
    handleSuperficieMaxChange: escribirTexto("superficieMax"),
    handlePrecioMinChange: escribirTexto("precioMin"),
    handlePrecioMaxChange: escribirTexto("precioMax"),
    clearFilters,
  };
};
