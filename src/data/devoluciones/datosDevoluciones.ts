// File: src/data/datosDevoluciones.ts

export interface InfoDevoluciones {
  titulo: string;
  descripcion: string;
  imagenSrc: string;
  imagenAlt: string;
}

export const datosDevoluciones: InfoDevoluciones = {
  titulo: "Política de Devoluciones",
  descripcion: "Todas las ventas son finales. No se aceptan devoluciones ni cambios.",
  imagenSrc: "/src/assets/img/landing/returns.png", // Ajusta la ruta según tu estructura
  imagenAlt: "No se aceptan devoluciones"
};