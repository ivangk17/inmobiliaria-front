import { describe, test, expect } from "vitest";
import {
  parseFiltros,
  filtrosToQuery,
  filtrosToApiQuery,
  ordenarPropiedades,
} from "./filtros.js";

describe("mapeo de filtros a query params", () => {
  test("parseFiltros lee listas y deja vacíos los ausentes", () => {
    const f = parseFiltros("tipo=Casa&habitaciones=2,3&ubicacion=San Isidro");
    expect(f.tipo).toBe("Casa");
    expect(f.habitaciones).toEqual(["2", "3"]);
    expect(f.ubicacion).toBe("San Isidro");
    expect(f.banos).toEqual([]);
    expect(f.precioMin).toBe("");
  });

  test("mapea el formato viejo enVenta a tipoOperacion", () => {
    expect(parseFiltros("enVenta=true").tipoOperacion).toEqual(["venta"]);
    expect(parseFiltros("enVenta=false").tipoOperacion).toEqual(["alquiler"]);
    expect(parseFiltros("enVenta=true,false").tipoOperacion).toEqual(["venta", "alquiler"]);
    // tipoOperacion tiene prioridad sobre el legacy
    expect(parseFiltros("tipoOperacion=alquiler&enVenta=true").tipoOperacion).toEqual([
      "alquiler",
    ]);
  });

  test("filtrosToQuery y parseFiltros son ida y vuelta", () => {
    const original = parseFiltros(
      "tipo=Casa&habitaciones=2,3&banos=1&tipoOperacion=venta&ubicacion=San Fernando&precioMin=1000&sortBy=price-asc"
    );
    expect(parseFiltros(filtrosToQuery(original))).toEqual(original);
  });

  test("filtrosToQuery mantiene enVenta para no romper links viejos", () => {
    expect(filtrosToQuery(parseFiltros("tipoOperacion=venta,alquiler"))).toContain(
      "enVenta=true%2Cfalse"
    );
  });

  test("filtrosToApiQuery traduce a los parámetros del backend", () => {
    expect(filtrosToApiQuery(parseFiltros("habitaciones=5%2B"))).toBe("habitacionesMin=5");
    expect(filtrosToApiQuery(parseFiltros("banos=5%2B"))).toBe("banosMin=5");
    expect(filtrosToApiQuery(parseFiltros("habitaciones=2,3"))).toBe("habitaciones=2%2C3");
    expect(filtrosToApiQuery(parseFiltros("ubicacion=Beccar&precioMax=500"))).toBe(
      "ubicacion=Beccar&precioMax=500"
    );
    expect(filtrosToApiQuery(parseFiltros(""))).toBe("");
  });

  test("ordenarPropiedades: por defecto tipo alfabético y luego precio", () => {
    const lista = [
      { titulo: "c", tipo: "Departamento", precioARG: 100 },
      { titulo: "a", tipo: "Casa", precioARG: 300 },
      { titulo: "b", tipo: "Casa", precioARG: 200 },
    ];
    expect(ordenarPropiedades(lista, "").map((p) => p.titulo)).toEqual(["b", "a", "c"]);
    // no muta la lista original
    expect(lista[0].titulo).toBe("c");
  });

  test("ordenarPropiedades: sortBy explícito y precio en dólares como fallback", () => {
    const lista = [
      { titulo: "b", tipo: "Casa", precioDOL: 300 },
      { titulo: "a", tipo: "Casa", precioARG: 100 },
    ];
    expect(ordenarPropiedades(lista, "price-desc").map((p) => p.titulo)).toEqual(["b", "a"]);
    expect(ordenarPropiedades(lista, "title-asc").map((p) => p.titulo)).toEqual(["a", "b"]);
  });
});
