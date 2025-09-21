// File: src/data/faqs/datosFaqs.ts

export interface PreguntaFAQ {
  question: string;
  answer: string;
}

export interface CategoriaFAQ {
  category: string;
  questions: PreguntaFAQ[];
}

export interface InfoFAQs {
  titulo: string;
  descripcion: string;
  tituloContacto: string;
  descripcionContacto: string;
  textoBotonContacto: string;
  categorias: CategoriaFAQ[];
}

export const datosFaqs: InfoFAQs = {
  titulo: "Preguntas Frecuentes",
  descripcion: "Encuentra respuestas a las preguntas más comunes sobre nuestros productos, pedidos, envíos y más. Si no encuentras lo que buscas, no dudes en contactarnos.",
  tituloContacto: "¿No encontraste lo que buscabas?",
  descripcionContacto: "Nuestro equipo de atención al cliente está listo para ayudarte con cualquier pregunta adicional que puedas tener.",
  textoBotonContacto: "Contáctanos",
  categorias: [
    {
      category: "Pedidos y Compras",
      questions: [
        {
          question: "¿Cómo puedo realizar un pedido?",
          answer: "Puedes realizar un pedido navegando por nuestra tienda, seleccionando los productos que deseas y agregándolos al carrito. Una vez que hayas terminado de seleccionar, ve al carrito, revisa tu pedido y procede al pago siguiendo las instrucciones en pantalla."
        },
        {
          question: "¿Qué métodos de pago aceptan?",
          answer: "Aceptamos tarjetas de crédito y débito (Visa, MasterCard, American Express), PayPal, transferencias bancarias y pago en efectivo en puntos autorizados."
        },
        {
          question: "¿Es seguro comprar en su sitio?",
          answer: "Sí, todas nuestras transacciones están protegidas con encriptación SSL de 256 bits. Además, no almacenamos los datos de tus tarjetas de crédito en nuestros servidores."
        },
        {
          question: "¿Puedo modificar o cancelar mi pedido?",
          answer: "Puedes modificar o cancelar tu pedido dentro de las 2 horas posteriores a la compra, siempre y cuando no haya sido procesado. Para hacerlo, contacta a nuestro servicio al cliente."
        }
      ]
    },
    {
      category: "Envíos y Entregas",
      questions: [
        {
          question: "¿Cuánto tarda en llegar mi pedido?",
          answer: "Los tiempos de entrega varían según tu ubicación. En la Ciudad Principal, la entrega toma 24-48 horas. Para Ciudades Secundarias, de 2 a 3 días. En Zonas Rurales, de 3 a 5 días hábiles."
        },
        {
          question: "¿Cómo puedo rastrear mi pedido?",
          answer: "Una vez que tu pedido haya sido enviado, recibirás un correo electrónico con el número de seguimiento. Puedes utilizar este número en la sección 'Rastrear Pedido' de nuestra web o directamente en el sitio de la empresa de mensajería."
        },
        {
          question: "¿Realizan envíos internacionales?",
          answer: "Sí, realizamos envíos internacionales a la mayoría de los países. Los costos y tiempos de entrega varían según la ubicación. Puedes consultar las tarifas durante el proceso de compra."
        }
      ]
    },
    {
      category: "Devoluciones y Reembolsos",
      questions: [
        {
          question: "¿Cuál es su política de devoluciones?",
          answer: "No se aceptan devoluciones"
        }
      ]
    },
    {
      category: "Productos y Catálogo",
      questions: [
        {
          question: "¿Cómo sé si un producto está disponible?",
          answer: "En la página de cada producto se muestra la disponibilidad actual. Si un producto está agotado, puedes registrarte para recibir una notificación cuando vuelva a estar disponible."
        },
        {
          question: "¿Puedo solicitar un producto que no está en el catálogo?",
          answer: "Sí, aceptamos solicitudes especiales. Contáctanos con los detalles del producto que buscas y haremos lo posible por conseguirlo para ti."
        },
        {
          question: "¿Los precios incluyen impuestos?",
          answer: "Sí, todos nuestros precios incluyen IVA y demás impuestos aplicables. En el resumen del pedido podrás ver el desglose completo."
        }
      ]
    },
    {
      category: "Cuenta y Privacidad",
      questions: [
        {
          question: "¿Necesito crear una cuenta para comprar?",
          answer: "No es obligatorio, puedes realizar compras como invitado. Sin embargo, crear una cuenta te permite acceder a tu historial de pedidos, guardar direcciones y agilizar futuras compras."
        },
        {
          question: "¿Cómo puedo cambiar mi contraseña o información personal?",
          answer: "Puedes modificar tu información personal iniciando sesión en tu cuenta y accediendo a la sección 'Mi Perfil'. Allí encontrarás opciones para actualizar tus datos y cambiar tu contraseña."
        },
        {
          question: "¿Qué hacen con mi información personal?",
          answer: "Respetamos tu privacidad y solo utilizamos tu información para procesar tus pedidos y mejorar tu experiencia de compra. No compartimos tus datos con terceros sin tu consentimiento. Puedes consultar nuestra Política de Privacidad para más detalles."
        }
      ]
    }
  ]
};