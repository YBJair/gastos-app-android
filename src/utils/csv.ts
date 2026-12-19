import type { Gasto } from "../context/gastos-context";

const escaparCampo = (valor: string | number) => {
  const texto = String(valor);

  if (/[",\r\n]/.test(texto)) {
    return `"${texto.replace(/"/g, '""')}"`;
  }

  return texto;
};

export const crearContenidoCsv = (gastos: Gasto[]) => {
  const cabecera = "fecha,concepto,monto";
  const filas = gastos.map((gasto) =>
    [
      escaparCampo(gasto.fecha),
      escaparCampo(gasto.concepto),
      escaparCampo(gasto.monto),
    ].join(","),
  );

  return `\uFEFF${[cabecera, ...filas].join("\r\n")}`;
};
