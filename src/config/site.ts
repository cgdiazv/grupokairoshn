export type CoreServiceIcon =
  | "Ship"
  | "Plane"
  | "Truck"
  | "FileCheck2"
  | "Layers"
  | "ShieldCheck";

export type CommitmentIcon =
  | "Headset"
  | "TrendingUp"
  | "Globe"
  | "ClipboardCheck"
  | "Layers";

export type ProjectServiceIcon =
  | "Cog"
  | "HardHat"
  | "Truck"
  | "Zap"
  | "Tractor"
  | "PackageCheck";

export interface LogisticsService {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  shortDescription: string;
  description: string[];
  highlights: string[];
  closingNote: string;
  icon: CoreServiceIcon;
  image: string;
  imageAlt: string;
}

export interface CommitmentItem {
  id: string;
  title: string;
  description: string;
  icon: CommitmentIcon;
}

export interface ServiceCategory {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  icon: ProjectServiceIcon;
}

const siteMedia = {
  logo: "/logo.webp",
  heroBackground: "/hero-logistics-bg.jpg",
  integratedLogistics: "/logistica-integral-3pl.jpg",
  modalityAir: "/modalidad-aereo.jpg",
  modalityLand: "/modalidad-terrestre.jpg",
  modalityCustoms: "/modalidad-aduanas.jpg",
  modalityInsurance: "/modalidad-seguros.jpg",
  heroForklift:
    "/descarga-montacargas-hyster-maquinaria-industrial-honduras-grupo-kairos.webp",
  projectCargoManeuver:
    "/maniobra-carga-sobredimensionada-project-cargo-honduras-grupo-kairos.webp",
  heavyTransportPortrait:
    "/transporte-carga-pesada-maquinaria-industrial-san-pedro-sula-grupo-kairos.webp",
} as const;

export const siteConfig = {
  name: "Grupo Kairos",
  tagline: "Soluciones 3PL y transporte internacional de carga",
  description:
    "Operador logístico 3PL y agente de carga internacional en Honduras. Coordinamos transporte marítimo, aéreo y terrestre, gestión aduanera, logística integral puerta a puerta y seguros de carga.",
  domain: "https://www.grupokairoshn.com",
  locale: "es_HN",
  seo: {
    ogImage: "/hero-logistics-bg.jpg",
    keywords: [
      "Grupo Kairos",
      "Grupo Kairos Honduras",
      "operador logístico 3PL Honduras",
      "agente de carga internacional Honduras",
      "logística integral San Pedro Sula",
      "transporte marítimo FCL LCL Honduras",
      "transporte aéreo de carga Honduras",
      "transporte terrestre FTL LTL Honduras",
      "gestión aduanera Honduras",
      "logística puerta a puerta Honduras",
      "seguros de carga internacional",
      "importación y exportación Honduras",
      "transporte de maquinaria industrial Honduras",
      "project cargo Honduras",
    ],
  },
  navigation: [
    { label: "Inicio", href: "/" },
    { label: "Nuestra Empresa", href: "/nuestra-empresa" },
    { label: "Servicios", href: "/servicios" },
    { label: "Contacto", href: "/contacto" },
  ] as const,
  media: siteMedia,
  contact: {
    address: "San Pedro Sula, Cortés, Honduras",
    phoneDisplay: "(504) 8833-9844",
    phoneHref: "tel:+50488339844",
    whatsappHref:
      "https://wa.me/50488339844?text=Hola%2C%20me%20gustar%C3%ADa%20cotizar%20una%20operaci%C3%B3n%20log%C3%ADstica%20con%20Grupo%20Kairos.",
    email: "ventas@grupokairoshn.com",
    emailHref: "mailto:ventas@grupokairoshn.com",
  },
  // Leave empty until the client launches social profiles
  socials: {
    facebook: "",
    instagram: "",
    linkedin: "",
  },
  services: [
    {
      id: "transporte-maritimo",
      slug: "transporte-maritimo",
      title: "Transporte marítimo",
      tagline:
        "Conectamos tu cadena de suministro con los principales puertos del mundo.",
      shortDescription:
        "Soluciones marítimas internacionales FCL y LCL para importaciones y exportaciones, optimizando costos y tiempos de tránsito.",
      description: [
        "En Grupo Kairos gestionamos operaciones de transporte marítimo internacional para importaciones y exportaciones, ofreciendo rutas competitivas y capacidad confiable desde y hacia los principales mercados globales.",
        "Diseñamos cada embarque según los requerimientos operativos de tu carga, optimizando fletes, tiempos de tránsito y la coordinación documental de extremo a extremo.",
      ],
      highlights: [
        "FCL (Full Container Load): contenedores completos exclusivos para tu operación.",
        "LCL (Less than Container Load): carga consolidada para volúmenes parciales.",
        "Embarques marítimos de importación y exportación.",
        "Gestión y control de documentación de transporte.",
        "Coordinación logística desde origen hasta destino final.",
      ],
      closingNote:
        "Eficiencia marítima pensada para la rentabilidad y continuidad de tu operación.",
      icon: "Ship",
      image: siteMedia.heroBackground,
      imageAlt:
        "Buque portacontenedores y grúas portuarias para transporte marítimo internacional FCL y LCL",
    },
    {
      id: "transporte-aereo",
      slug: "transporte-aereo",
      title: "Transporte aéreo",
      tagline:
        "Velocidad, trazabilidad y prioridad para tus embarques internacionales.",
      shortDescription:
        "Flete aéreo internacional para carga general, consolidada y envíos prioritarios a través de nuestra red global de agentes.",
      description: [
        "Ofrecemos soluciones de transporte aéreo orientadas a empresas que requieren tiempos de tránsito reducidos, manejo seguro y alta confiabilidad en su cadena de abastecimiento.",
        "Coordinamos importaciones y exportaciones aéreas para distintos perfiles de carga mediante nuestra red internacional de agentes y aliados logísticos.",
      ],
      highlights: [
        "Importaciones y exportaciones por vía aérea.",
        "Manejo de carga general.",
        "Carga urgente y embarques prioritarios (time-critical).",
        "Carga aérea consolidada.",
        "Gestión documental y seguimiento continuo de carga.",
      ],
      closingNote:
        "Cuando el tiempo es crítico, conectamos tu carga con el destino que tu operación exige.",
      icon: "Plane",
      image: siteMedia.modalityAir,
      imageAlt:
        "Avión carguero en pista durante carga de contenedores aéreos internacionales",
    },
    {
      id: "transporte-terrestre",
      slug: "transporte-terrestre",
      title: "Transporte terrestre",
      tagline:
        "Cobertura terrestre nacional e internacional adaptada a cada volumen de carga.",
      shortDescription:
        "Transporte FTL y LTL, acarreo de contenedores y traslados portuarios y aeroportuarios con puntualidad y flexibilidad operativa.",
      description: [
        "Brindamos soluciones flexibles de transporte terrestre nacional e internacional para movilizar desde cargas parciales hasta unidades completas con altos estándares de puntualidad y seguridad.",
        "Estructuramos cada ruta y unidad según las características de tu operación, integrando el tramo terrestre con tus embarques marítimos y aéreos.",
      ],
      highlights: [
        "FTL (Full Truck Load): camión completo dedicado.",
        "LTL (Less Than Truck Load): carga parcial o consolidada.",
        "Acarreo y transporte de contenedores.",
        "Transporte de carga general.",
        "Transporte terrestre internacional y distribución nacional.",
        "Coordinación de recolecciones y entregas programadas.",
        "Traslados desde y hacia puertos y aeropuertos.",
      ],
      closingNote:
        "Conectamos rutas, mercados y oportunidades para impulsar tu negocio.",
      icon: "Truck",
      image: siteMedia.modalityLand,
      imageAlt:
        "Camión de transporte terrestre de carga FTL y LTL en carretera",
    },
    {
      id: "gestion-aduanera",
      slug: "gestion-aduanera",
      title: "Gestión aduanera",
      tagline:
        "Despachos ágiles respaldados por coordinación documental y cumplimiento normativo.",
      shortDescription:
        "Coordinación y acompañamiento en trámites y despachos aduaneros de importación y exportación junto a aliados especializados.",
      description: [
        "Coordinamos y damos soporte a los procesos de gestión aduanera de importación y exportación, procurando que cada operación cuente con la documentación exacta y los procedimientos vigentes.",
        "Trabajamos de la mano con aliados estratégicos y profesionales especializados del área aduanera para agilizar el despacho y facilitar el cumplimiento de los requisitos aplicables a cada embarque.",
      ],
      highlights: [
        "Coordinación integral de trámites aduaneros.",
        "Gestión y seguimiento de despachos de importación.",
        "Gestión y seguimiento de despachos de exportación.",
        "Revisión y coordinación documental.",
        "Asesoría sobre requisitos y documentación de comercio exterior.",
        "Seguimiento continuo del proceso de liberación de mercancías.",
      ],
      closingNote:
        "Tu tranquilidad operativa también forma parte de nuestra logística.",
      icon: "FileCheck2",
      image: siteMedia.modalityCustoms,
      imageAlt:
        "Contenedores sellados en recinto portuario listos para despacho y gestión aduanera",
    },
    {
      id: "logistica-integral",
      slug: "logistica-integral",
      title: "Logística integral (3PL)",
      tagline:
        "Un solo operador 3PL para coordinar cada eslabón de tu cadena de suministro.",
      shortDescription:
        "Orquestación multimodal puerta a puerta: transporte, consolidación, coordinación aduanera y control operativo bajo una misma gestión.",
      description: [
        "En Grupo Kairos entendemos que cada cadena de suministro tiene requerimientos distintos. Nuestras soluciones de logística integral (3PL) unifican transporte, coordinación aduanera y gestión de carga bajo un único punto de contacto.",
        "Articulamos la comunicación entre proveedores, agentes internacionales, transportistas y clientes para ofrecer una operación sincronizada, visible y eficiente de origen a destino.",
      ],
      highlights: [
        "Integración multimodal: transporte marítimo, aéreo y terrestre.",
        "Consolidación y desconsolidación de carga.",
        "Coordinación de transporte nacional e internacional.",
        "Gestión y coordinación aduanera.",
        "Recolección en origen y entrega final de mercancías.",
        "Coordinación de embarques puerta a puerta (Door-to-Door).",
        "Seguimiento, trazabilidad y control de operaciones logísticas.",
      ],
      closingNote:
        "Un solo aliado estratégico para integrar todas tus necesidades logísticas.",
      icon: "Layers",
      image: siteMedia.integratedLogistics,
      imageAlt:
        "Centro de distribución y logística integral multimodal 3PL con contenedores, camiones y carga aérea",
    },
    {
      id: "seguros-de-carga",
      slug: "seguros-de-carga",
      title: "Seguros de carga",
      tagline:
        "Respaldo y cobertura para proteger el valor de tu mercancía en tránsito.",
      shortDescription:
        "Coordinación de pólizas de seguro para carga marítima, aérea, terrestre y maquinaria junto a aseguradoras especializadas.",
      description: [
        "Coordinamos seguros de carga para operaciones de transporte nacional e internacional, ofreciendo alternativas de cobertura que protegen tus mercancías frente a los riesgos del tránsito.",
        "Entendemos el valor estratégico de cada embarque; por ello facilitamos acceso a pólizas adaptadas al perfil de tu operación mediante proveedores y compañías aseguradoras especializadas.",
      ],
      highlights: [
        "Seguro para operaciones de importación y exportación.",
        "Cobertura para transporte marítimo, aéreo y terrestre.",
        "Seguro para carga general.",
        "Opciones de aseguramiento para maquinaria y equipos.",
        "Asesoría y coordinación en caso de siniestros, según las condiciones de la póliza.",
      ],
      closingNote:
        "Tu mercancía representa una inversión; te ayudamos a protegerla durante todo su recorrido.",
      icon: "ShieldCheck",
      image: siteMedia.modalityInsurance,
      imageAlt:
        "Maquinaria industrial y cajas de exportación aseguradas y sujetas para protección de carga en tránsito",
    },
  ] satisfies LogisticsService[],
  commitments: [
    {
      id: "atencion-personalizada",
      title: "Atención personalizada",
      description:
        "Cada cliente y operación recibe seguimiento dedicado y soluciones ajustadas a las prioridades de su cadena de suministro.",
      icon: "Headset",
    },
    {
      id: "soluciones-competitivas",
      title: "Soluciones competitivas",
      description:
        "Evaluamos rutas, modalidades y esquemas de consolidación para optimizar tus costos logísticos totales.",
      icon: "TrendingUp",
    },
    {
      id: "alcance-internacional",
      title: "Alcance internacional",
      description:
        "Coordinamos embarques a través de una red de agentes y aliados estratégicos en los principales mercados globales.",
      icon: "Globe",
    },
    {
      id: "compromiso-responsabilidad",
      title: "Compromiso y responsabilidad",
      description:
        "Garantizamos acompañamiento proactivo, comunicación clara y trazabilidad en cada etapa del proceso logístico.",
      icon: "ClipboardCheck",
    },
    {
      id: "soluciones-integrales",
      title: "Soluciones integrales 3PL",
      description:
        "Integramos transporte multimodal, gestión aduanera y aseguramiento bajo una misma coordinación operativa.",
      icon: "Layers",
    },
  ] satisfies CommitmentItem[],
  projectServices: [
    {
      id: "maquinaria-equipos-industriales",
      slug: "maquinaria-y-equipos-industriales",
      title: "Proyectos de maquinaria y equipos industriales",
      shortDescription:
        "Transporte, manejo especializado y coordinación integral para maquinaria pesada y líneas industriales.",
      icon: "Cog",
    },
    {
      id: "construccion-infraestructura",
      slug: "construccion-e-infraestructura",
      title: "Proyectos de construcción e infraestructura",
      shortDescription:
        "Soluciones logísticas para materiales estructurales, equipos de obra y suministros de gran escala.",
      icon: "HardHat",
    },
    {
      id: "carga-sobredimensionada-pesada",
      slug: "carga-sobredimensionada-y-pesada",
      title: "Proyectos de carga sobredimensionada y pesada",
      shortDescription:
        "Planificación de rutas, permisos y traslado seguro de cargas fuera de dimensiones estándar.",
      icon: "Truck",
    },
    {
      id: "sector-energetico",
      slug: "sector-energetico",
      title: "Proyectos de sector energético",
      shortDescription:
        "Logística especializada para componentes, generadores y equipos del sector energía.",
      icon: "Zap",
    },
    {
      id: "agricolas-industriales",
      slug: "agricolas-e-industriales",
      title: "Proyectos agrícolas e industriales",
      shortDescription:
        "Abastecimiento y movilización de equipos para operaciones agroindustriales y plantas de proceso.",
      icon: "Tractor",
    },
    {
      id: "logisticos-integrales-project-cargo",
      slug: "proyectos-logisticos-integrales",
      title: "Proyectos logísticos integrales (Project Cargo)",
      shortDescription:
        "Gestión puerta a puerta de proyectos complejos, coordinando cada etapa desde origen hasta sitio.",
      icon: "PackageCheck",
    },
  ] satisfies ServiceCategory[],
};
