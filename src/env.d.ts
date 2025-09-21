/// <reference types="astro/client" />

// Extiende los tipos de Astro para las directivas client:*
declare namespace astroHTML.JSX {
  interface IntrinsicAttributes {
    'client:load'?: boolean;
    'client:idle'?: boolean;
    'client:visible'?: boolean;
    'client:media'?: string;
    'client:only'?: string;
  }
}

// Tipos para CSS Modules
declare module '*.module.css' {
  const classes: Record<string, string>;
  export default classes;
}

declare module '*.module.scss' {
  const classes: Record<string, string>;
  export default classes;
}