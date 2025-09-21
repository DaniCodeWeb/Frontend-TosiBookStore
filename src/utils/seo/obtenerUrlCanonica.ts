/**src/utils/seo/obtenerUrlCanonica.ts*/
export function obtenerUrlCanonica(
    urlCanonica?: string,
    sitio?: string,
    urlRuta?: string
  ): string {
    try {
      if (urlCanonica) return urlCanonica;
      if (sitio && urlRuta) return (new URL(urlRuta, sitio).toString() as string);
      if (urlRuta) return `http://localhost:3000${urlRuta}`;
      return "/";
    } catch {
      return "/";
    }
  }