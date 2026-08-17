// Lógica de filtros compartida entre el Server Component (carga inicial) y el
// cliente (interacción). Módulo puro: sin hooks ni "use client", para que el
// listado que renderiza el server y el que rearma el cliente sean idénticos.

export const FILTROS_VACIOS = {
  sortBy: "",
  tipo: "",
  habitaciones: [],
  banos: [],
  tipoOperacion: [],
  superficieMin: "",
  superficieMax: "",
  ubicacion: "",
  precioMin: "",
  precioMax: "",
};

// URL → filtros. Acepta el formato viejo `enVenta=true,false` para no romper
// links ya compartidos o indexados.
export function parseFiltros(queryString) {
  const p = new URLSearchParams(queryString);
  const lista = (clave) => p.get(clave)?.split(",").filter(Boolean) ?? [];

  return {
    sortBy: p.get("sortBy") || "",
    tipo: p.get("tipo") || "",
    habitaciones: lista("habitaciones"),
    banos: lista("banos"),
    tipoOperacion: p.get("tipoOperacion")
      ? lista("tipoOperacion")
      : lista("enVenta").map((v) => (v === "true" ? "venta" : "alquiler")),
    superficieMin: p.get("superficieMin") || "",
    superficieMax: p.get("superficieMax") || "",
    ubicacion: p.get("ubicacion") || "",
    precioMin: p.get("precioMin") || "",
    precioMax: p.get("precioMax") || "",
  };
}

// Filtros → query string de la app (la que se ve en la barra de direcciones).
export function filtrosToQuery(filters) {
  const params = new URLSearchParams();

  if (filters.sortBy) params.set("sortBy", filters.sortBy);
  if (filters.tipo) params.set("tipo", filters.tipo);
  if (filters.habitaciones.length > 0) params.set("habitaciones", filters.habitaciones.join(","));
  if (filters.banos.length > 0) params.set("banos", filters.banos.join(","));
  if (filters.tipoOperacion?.length > 0) {
    params.set("tipoOperacion", filters.tipoOperacion.join(","));
    // Compatibilidad con URLs antiguas: añadir enVenta cuando corresponda
    const enVentaVals = filters.tipoOperacion
      .filter((t) => t === "venta" || t === "alquiler")
      .map((t) => (t === "venta" ? "true" : "false"));
    if (enVentaVals.length > 0) params.set("enVenta", enVentaVals.join(","));
  }
  if (filters.superficieMin) params.set("superficieMin", filters.superficieMin);
  if (filters.superficieMax) params.set("superficieMax", filters.superficieMax);
  if (filters.ubicacion) params.set("ubicacion", filters.ubicacion);
  if (filters.precioMin) params.set("precioMin", filters.precioMin);
  if (filters.precioMax) params.set("precioMax", filters.precioMax);

  return params.toString();
}

// Filtros → query string que espera el backend (nombres distintos a los de la app).
export function filtrosToApiQuery(filters) {
  const apiFilters = {};

  if (filters.tipo) apiFilters.tipo = filters.tipo;

  if (filters.habitaciones.length > 0) {
    if (filters.habitaciones.includes("5+")) {
      apiFilters.habitacionesMin = 5;
    } else {
      apiFilters.habitaciones = filters.habitaciones.map((h) => parseInt(h)).join(",");
    }
  }

  if (filters.banos.length > 0) {
    if (filters.banos.includes("5+")) {
      apiFilters.banosMin = 5;
    } else {
      apiFilters.banos = filters.banos.map((b) => parseInt(b)).join(",");
    }
  }

  if (filters.tipoOperacion?.length > 0) {
    apiFilters.tipoOperacion = filters.tipoOperacion.join(",");
  }
  if (filters.superficieMin) apiFilters.superficieMin = filters.superficieMin;
  if (filters.superficieMax) apiFilters.superficieMax = filters.superficieMax;
  if (filters.ubicacion) apiFilters.ubicacion = filters.ubicacion;
  if (filters.precioMin) apiFilters.precioMin = filters.precioMin;
  if (filters.precioMax) apiFilters.precioMax = filters.precioMax;

  return new URLSearchParams(apiFilters).toString();
}

// Orden: el explícito de sortBy, o por tipo alfabético y luego precio ascendente.
export function ordenarPropiedades(propiedades, sortBy) {
  const ordenadas = [...propiedades];
  const precio = (p) => p.precioARG ?? p.precioDOL ?? 0;

  if (sortBy) {
    const [field, order] = sortBy.split("-");
    return ordenadas.sort((a, b) => {
      if (field === "title") {
        return order === "asc"
          ? a.titulo.localeCompare(b.titulo)
          : b.titulo.localeCompare(a.titulo);
      }
      if (field === "price") {
        return order === "asc" ? precio(a) - precio(b) : precio(b) - precio(a);
      }
      if (field === "type") {
        const tipoA = a.tipo || "";
        const tipoB = b.tipo || "";
        return order === "asc" ? tipoA.localeCompare(tipoB) : tipoB.localeCompare(tipoA);
      }
      return 0;
    });
  }

  return ordenadas.sort((a, b) => {
    const tipoComparison = (a.tipo || "").localeCompare(b.tipo || "");
    if (tipoComparison !== 0) return tipoComparison;
    return precio(a) - precio(b);
  });
}
