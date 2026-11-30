export interface ServiceItem {
  id: string;
  name: string;
  category: "pestanas" | "cejas" | "unas";
  cronixName: string; // Nombre normalizado canónico para Cronix
  description: string;
  basePriceUSD: number;
  durationMin: number;
  features: string[];
  image: string;
  tags: string[];
  isPopular?: boolean;
}

export const BUSINESS_CONFIG = {
  name: "R.S Studio's",
  slug: "#rsstudio",
  owner: "Estefani",
  whatsappNumber: "584247093000",
  address: "Calle 21 con Av 3 Independencia, C.C. Galerías de Antaño, Local 19, Mérida",
  hours: {
    weekdays: "9:00 am - 6:00 pm",
    saturday: "9:00 am - 5:00 pm",
    sunday: "Cerrado",
  },
  email: "rsstudio.ve@gmail.com",
  instagram: "@rsstudio.ve",
  instagramUrl: "https://instagram.com/rsstudio.ve",
};

export const SERVICES_CATALOG: ServiceItem[] = [
  // --- PESTAÑAS ---
  {
    id: "pestanas-clasicas",
    name: "Extensiones Clásicas (Efecto Rímel)",
    category: "pestanas",
    cronixName: "Extensiones Clásicas",
    description: "Técnica pelo a pelo para un look natural, elegante y con definición diaria sin dañar tu pestaña natural.",
    basePriceUSD: 20,
    durationMin: 90,
    features: [
      "Aplicación pelo a pelo 1:1",
      "Efecto natural y ordenado",
      "Grosor y curvatura personalizada",
      "Duración de 3 a 4 semanas",
    ],
    image: "/pestañas.jpeg",
    tags: ["natural", "clasico", "diario", "discreto", "pelo a pelo"],
    isPopular: true,
  },
  {
    id: "pestanas-volumen-ruso",
    name: "Extensiones Volumen Ruso",
    category: "pestanas",
    cronixName: "Volumen Ruso",
    description: "Abanicos ultrafinos hechos a mano para una mirada tupida, oscura e impactante con máxima ligereza.",
    basePriceUSD: 30,
    durationMin: 120,
    features: [
      "Abanicos 3D a 6D ultraligeros",
      "Máxima densidad y volumen",
      "Retención prolongada",
      "Diseño adaptado a la forma del ojo",
    ],
    image: "/pestañas 3.jpeg",
    tags: ["volumen", "dramatico", "tupido", "intenso", "glamour", "fiesta"],
    isPopular: true,
  },
  {
    id: "pestanas-hibridas",
    name: "Extensiones Híbridas",
    category: "pestanas",
    cronixName: "Extensiones Híbridas",
    description: "La combinación perfecta entre técnica clásica y volumen ruso para una mirada con textura y dimensión.",
    basePriceUSD: 25,
    durationMin: 105,
    features: [
      "Mezcla de técnica clásica y volumen",
      "Efecto texturizado y fresco",
      "Ideal para pestañas con huequitos",
      "Versatilidad día y noche",
    ],
    image: "/pestañas.jpeg",
    tags: ["hibrido", "textura", "medio volumen", "elegante", "wispy"],
  },
  {
    id: "pestanas-lifting",
    name: "Lifting de Pestañas + Keratina & Tinte",
    category: "pestanas",
    cronixName: "Lifting de Pestañas",
    description: "Tratamiento que eleva y curva tu propia pestaña natural desde la raíz, aportando brillo y tinte profundo.",
    basePriceUSD: 18,
    durationMin: 60,
    features: [
      "Curvatura sobre pestaña 100% natural",
      "Nutrición intensiva con baño de keratina",
      "Tinte negro profundo incluido",
      "Duración de 6 a 8 semanas",
    ],
    image: "/pestañas 2.jpeg",
    tags: ["lifting", "natural", "sin extensiones", "keratina", "tinte"],
  },

  // --- CEJAS ---
  {
    id: "cejas-microblading",
    name: "Microblading Pelo a Pelo",
    category: "cejas",
    cronixName: "Microblading",
    description: "Micropigmentación semipermanente pelo a pelo para reconstruir, definir y rellenar cejas con acabado hiperrealista.",
    basePriceUSD: 60,
    durationMin: 150,
    features: [
      "Diseño previo con visagismo facial",
      "Técnica pelo a pelo hiperrealista",
      "Pigmentos orgánicos certificados",
      "Duración de 12 a 18 meses",
    ],
    image: "/pestañas 2.jpeg",
    tags: ["microblading", "cejas", "semipermanente", "definicion", "reconstruccion"],
    isPopular: true,
  },
  {
    id: "cejas-laminado",
    name: "Laminado de Cejas + Visagismo y Tinte",
    category: "cejas",
    cronixName: "Laminado de Cejas",
    description: "Alisado y fijación del vello rebelde para lograr un efecto peinado, tupido, ordenado y en tendencia.",
    basePriceUSD: 20,
    durationMin: 60,
    features: [
      "Efecto ceja peinada y orgánica",
      "Diseño con visagismo según tu rostro",
      "Tinte de sombreado temporal",
      "Duración de 4 a 6 semanas",
    ],
    image: "/pestañas 3.jpeg",
    tags: ["laminado", "cejas organicas", "tendencia", "peinado", "tinte"],
  },

  // --- UÑAS ---
  {
    id: "unas-acrilicas-elegantes",
    name: "Uñas Acrílicas Esculpidas",
    category: "unas",
    cronixName: "Uñas Acrílicas",
    description: "Estructura resistente y duradera con acrílico de alta calidad, acabado natural y longitud a tu gusto.",
    basePriceUSD: 25,
    durationMin: 120,
    features: [
      "Preparación rusa de cutícula",
      "Esculpido o tip según la uña natural",
      "Esmaltado semipermanente en gel",
      "Alta resistencia y duración (3-4 semanas)",
    ],
    image: "/uñas 1.jpeg",
    tags: ["acrilico", "esculpido", "extensiones", "largo", "duradero"],
    isPopular: true,
  },
  {
    id: "unas-gel-polish",
    name: "Manicura Rusa + Gel Polish (Semipermanente)",
    category: "unas",
    cronixName: "Gel Polish Semipermanente",
    description: "Limpieza profunda de cutículas con torno profesional y esmaltado en gel de alto brillo y resistencia.",
    basePriceUSD: 15,
    durationMin: 75,
    features: [
      "Manicura combinada / rusa profunda",
      "Nivelación con base rubber fortalecedora",
      "Esmaltado bajo cutícula impecable",
      "Brillo intacto por más de 21 días",
    ],
    image: "/uñas 1.jpeg",
    tags: ["gel", "semipermanente", "manicura rusa", "natural", "brillo"],
  },
  {
    id: "unas-nail-art",
    name: "Nail Art Personalizado & Diseños en Tendencia",
    category: "unas",
    cronixName: "Nail Art Personalizado",
    description: "Mano alzada, encapsulados, french moderno, chrome effect o pedrería fina para un diseño exclusivo.",
    basePriceUSD: 28,
    durationMin: 135,
    features: [
      "Diseño personalizado según referencia",
      "Técnicas avanzadas (mano alzada, 3D, chrome)",
      "Materiales premium de decoración",
      "Acabado top coat sellado ultrabrillante",
    ],
    image: "/uñas 1.jpeg",
    tags: ["nail art", "diseno", "tendencia", "chrome", "francesa", "glamour"],
    isPopular: true,
  },
];

export const getServiceById = (id: string): ServiceItem | undefined => {
  return SERVICES_CATALOG.find((s) => s.id === id);
};

export const getServicesByCategory = (category: "pestanas" | "cejas" | "unas") => {
  return SERVICES_CATALOG.filter((s) => s.category === category);
};
