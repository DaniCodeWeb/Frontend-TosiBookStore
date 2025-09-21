/**src/utils/seo/obtenerTituloCompleto.ts*/
export function obtenerTituloCompleto(titulo: string): string {
    return titulo === "Inicio"
      ? "TOSIBOOKSTORE - Tu Librería Online de Confianza"
      : `${titulo} | TOSIBOOKSTORE`;
  }
  