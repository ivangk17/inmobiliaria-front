import { describe, test, expect, vi, afterEach } from "vitest";
import { fetchPropiedades } from "./propiedadesService.js";

const conRespuesta = (body) =>
  vi.spyOn(globalThis, "fetch").mockResolvedValue({ ok: true, json: async () => body });

afterEach(() => vi.restoreAllMocks());

describe("fetchPropiedades desenvuelve la respuesta del backend", () => {
  test("respuesta paginada: devuelve items", async () => {
    conRespuesta({ items: [{ _id: "1" }, { _id: "2" }], total: 2, page: 1 });
    expect(await fetchPropiedades()).toEqual([{ _id: "1" }, { _id: "2" }]);
  });

  test("array plano (backend viejo): lo devuelve tal cual", async () => {
    conRespuesta([{ _id: "1" }]);
    expect(await fetchPropiedades()).toEqual([{ _id: "1" }]);
  });

  test("forma inesperada: array vacío, no explota", async () => {
    conRespuesta({ total: 0 });
    expect(await fetchPropiedades()).toEqual([]);
  });
});
