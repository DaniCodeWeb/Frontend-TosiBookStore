/**src/utils/seo/crearUrlSegura.ts*/
export function crearUrlSegura(ruta: string, sitio?: string): string {
    try {
      if (sitio) return (new URL(ruta, sitio).toString() as string);
      return `http://localhost:3000${ruta.startsWith('/')? ruta : '/' + ruta}`;
    } catch {
      return ruta;
    }
  }