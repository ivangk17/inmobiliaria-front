// JSON.stringify no escapa "</script>": una descripción con ese texto cerraría
// el <script> y ejecutaría HTML arbitrario. Escapar "<" lo evita.
export const jsonLd = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
