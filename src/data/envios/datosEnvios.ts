// File: src/data/envios/datosEnvios.ts

export interface TiempoEntrega {
  region: string;
  tiempo: string;
}

export interface PasoRastreo {
  numero: number;
  descripcion: string;
}

export interface InfoEnvios {
  titulo: string;
  descripcion: string;
  subtitulo: string;
  tiemposEntrega: TiempoEntrega[];
  montoEnvioGratis: number;
  infoSeguimiento: string;
  tituloRastreo: string;
  pasosRastreo: PasoRastreo[];
  tituloContacto: string;
  descripcionContacto: string;
  textoBotonContacto: string;
  imagenEnvio: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

export const datosEnvios: InfoEnvios = {
  titulo: "Información de Envíos",
  descripcion: "Toda la información que necesitas saber sobre nuestros envíos y tiempos de entrega.",
  subtitulo: "Envíos a Todo el País",
  tiemposEntrega: [
    { region: "Ciudad Principal", tiempo: "24-48 horas" },
    { region: "Ciudades Secundarias", tiempo: "2-3 días" },
    { region: "Zonas Rurales", tiempo: "3-5 días" }
  ],
  montoEnvioGratis: 1000,
  infoSeguimiento: "Todos nuestros envíos incluyen número de seguimiento que recibirás por email",
  tituloRastreo: "¿Cómo rastrear tu pedido?",
  pasosRastreo: [
    {
      numero: 1,
      descripcion: "Revisa tu correo electrónico para encontrar el número de seguimiento que te enviamos cuando tu pedido fue despachado."
    },
    {
      numero: 2,
      descripcion: "Visita la sección \"Mis Pedidos\" en tu cuenta o haz clic en el enlace de seguimiento en el correo."
    },
    {
      numero: 3,
      descripcion: "Ingresa el número de seguimiento para ver el estado actual y la ubicación de tu pedido."
    }
  ],
  tituloContacto: "¿Necesitas ayuda con tu envío?",
  descripcionContacto: "Si tienes alguna duda sobre tu pedido o necesitas asistencia adicional, nuestro equipo está aquí para ayudarte.",
  textoBotonContacto: "Contactar Soporte",
  imagenEnvio: {
    src: "/assets/img/landing/delivery.png",
    alt: "Envíos y entregas",
    width: 400,
    height: 300
  }
};