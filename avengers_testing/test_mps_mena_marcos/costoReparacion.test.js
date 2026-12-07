
const { costoReparacion } = require("../src_mps_mena_marcos/costoReparacion");

test("Costo total", () => {
  const resultado = costoReparacion(20, 10);
  expect(resultado).toBe(200);
});
