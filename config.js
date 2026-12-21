// Datos ficticios de la demo. Edita este archivo para personalizar el sitio.
window.DETAIL_CONFIG = {
  nombre: "Art & Motion",
  firma: "Auto Detail Studio",
  descripcion: "Devolvemos a tu vehículo la presencia que merece. Cuidado especializado, precisión en cada proceso y acabados que hablan por sí solos.",
  colores: { fondo: "#08090b", superficie: "#111317", grafito: "#1b1e23", texto: "#f4f4f2", suave: "#aeb1b8", acento: "#f04b35" },
  // Logo opcional. Vacío usa el símbolo vectorial integrado.
  logo: "",
  // Número ficticio reservado para ficción. Sin número de destino, WhatsApp abre
  // el selector de contactos. Para un negocio real, agrega el número internacional
  // con código de país y solo dígitos, después de verificar que le pertenece.
  telefonoVisible: "+1 (202) 555-0147",
  whatsappNumero: "",
  mensaje: "Hola, me interesa conocer más sobre sus servicios de alta estética automotriz. Me gustaría solicitar información para mi vehículo.",
  direccion: "Boulevard del Acabado 120, Distrito Autódromo",
  horarios: ["Lunes a viernes · 09:00–18:00", "Sábado · 09:00–14:00", "Domingo · Cerrado"],
  // Estos enlaces abren las páginas generales. Sustituye las URL por las propias.
  // Usa "" para ocultar cualquiera de los enlaces.
  mapsUrl: "https://www.google.com/maps",
  instagramUrl: "https://www.instagram.com/",
  fotos: {
    portada: "assets/hero.webp",
    filosofia: "assets/wax.webp",
    interior: "assets/dash.webp",
    motor: "assets/engine.webp",
    plastico: "assets/cabin.webp",
    suspension: "assets/suspension.webp",
    lavado: "assets/foam.webp",
    pulido: "assets/polish.webp",
    cristal: "assets/water.webp",
    sellador: "assets/wash.webp",
    ceramico: "assets/ceramico.jpg",
    acabado: "assets/gt.webp",
    cierre: "assets/studio.webp"
  },
  // Cada servicio tiene un id único, título, descripción, foto y detalle gráfico.
  servicios: [
    // Categorías del filtro visual: limpieza, correccion y proteccion.
    { id: "interior", categoria: "limpieza", nombre: "Lavado de interior", descripcion: "Limpieza y cuidado de las superficies interiores del vehículo.", foto: "interior", icono: "interior" },
    { id: "motor", categoria: "limpieza", nombre: "Lavado y/o detallado de motor", descripcion: "Limpieza especializada del compartimento del motor.", foto: "motor", icono: "motor" },
    { id: "plasticos", categoria: "limpieza", nombre: "Detallado de plásticos", descripcion: "Limpieza y acondicionamiento de superficies plásticas.", foto: "plastico", icono: "layers" },
    { id: "suspension", categoria: "limpieza", nombre: "Detallado de suspensión", descripcion: "Limpieza y tratamiento estético de componentes accesibles de la suspensión.", foto: "suspension", icono: "wheel" },
    { id: "descontaminado", categoria: "correccion", nombre: "Descontaminado químico y mecánico de carrocería", descripcion: "Eliminación de contaminantes adheridos a la pintura mediante procesos especializados.", foto: "lavado", icono: "drop" },
    { id: "pulido", categoria: "correccion", nombre: "Pulido de carrocería", descripcion: "Tratamiento de la pintura para mejorar su apariencia y acabado.", foto: "pulido", icono: "spark" },
    { id: "cristales", categoria: "limpieza", nombre: "Limpieza de cristales", descripcion: "Limpieza especializada de las superficies de vidrio.", foto: "cristal", icono: "layers" },
    { id: "sarro", categoria: "correccion", nombre: "Remoción de sarro", descripcion: "Tratamiento de acumulaciones en canaletas del cofre y cajuela, emblemas y parte baja de puertas internas.", foto: "sellador", icono: "drop" },
    { id: "selladores", categoria: "proteccion", nombre: "Selladores de carrocería", descripcion: "Aplicación de productos protectores para la superficie exterior.", foto: "acabado", icono: "shield" },
    { id: "ceramico", categoria: "proteccion", nombre: "Recubrimiento cerámico", descripcion: "Aplicación de protección cerámica en carrocería y/o vidrios.", foto: "ceramico", icono: "shield" },
    { id: "molduras", categoria: "proteccion", nombre: "Detallado de molduras plásticas y aplicación de cerámico", descripcion: "Limpieza, acondicionamiento y protección de molduras plásticas.", foto: "plastico", icono: "layers" }
  ],
  // Los elementos de cada paquete son ids de servicios definidos arriba.
  moneda: "MXN",
  paquetes: [
    { nombre: "Básico", subtitulo: "Cuidado esencial", precio: 890, destacado: false, servicios: ["interior", "plasticos", "cristales"] },
    { nombre: "Premium", subtitulo: "Tratamiento integral", precio: 3490, destacado: true, servicios: ["interior", "motor", "plasticos", "suspension", "descontaminado", "pulido", "cristales", "sarro", "selladores", "ceramico", "molduras"] }
  ],
  // Fotografías independientes de stock. No representan trabajos propios.
  galeria: [
    { foto: "acabado", titulo: "Acabado de carrocería" },
    { foto: "pulido", titulo: "Proceso de pulido" },
    { foto: "interior", titulo: "Cuidado de interiores" },
    { foto: "motor", titulo: "Detalle de motor" },
    { foto: "lavado", titulo: "Preparación de superficie" },
    { foto: "ceramico", titulo: "Preparación del recubrimiento cerámico" }
  ]
};
