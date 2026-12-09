import cleaning from "@/assets/hero-cleaning-navy.png";
import team from "@/assets/social-impact.jpg";

export type BlogPost = {
  id: string;
  title: string;
  date: string;
  categories: string[];
  sector: string;
  service: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  body: { heading: string; paragraphs: string[] }[];
};

const drafts: Omit<BlogPost, "id" | "body">[] = [
  { title: "Espacios limpios para trabajar mejor", date: "2026-11-28", categories: ["Cuidado de espacios", "Bienestar"], sector: "Corporativo", service: "Aseo integral y cafetería", image: cleaning, imageAlt: "Profesional de aseo en un entorno corporativo", excerpt: "Ideas para organizar el cuidado de las instalaciones y acompañar el bienestar del equipo." },
  { title: "Las personas detrás de cada servicio", date: "2026-11-25", categories: ["Nuestro equipo"], sector: "Servicios", service: "Facility Services", image: team, imageAlt: "Equipo de servicios integrales", excerpt: "El trabajo en equipo y la atención a los detalles dan sentido a cada jornada." },
  { title: "El cuidado está en los detalles", date: "2026-11-21", categories: ["Consejos prácticos"], sector: "Corporativo", service: "Brigadas de aseo", image: cleaning, imageAlt: "Limpieza de una instalación corporativa", excerpt: "Una mirada a las pequeñas acciones que ayudan a conservar los espacios." },
  { title: "Zonas verdes que conectan con el bienestar", date: "2026-11-18", categories: ["Sostenibilidad", "Bienestar"], sector: "Empresarial", service: "Jardinería y paisajismo", image: "/images/services/gardening.jpg", imageAlt: "Plantas y herramientas para el cuidado de jardines", excerpt: "El valor de integrar el cuidado de las plantas en la vida de las instalaciones." },
  { title: "Planear el mantenimiento de tu infraestructura", date: "2026-11-14", categories: ["Consejos prácticos", "Cuidado de espacios"], sector: "Infraestructura", service: "Mantenimiento de infraestructura", image: "/images/services/construction.jpg", imageAlt: "Trabajo en un proyecto de infraestructura", excerpt: "Organizar prioridades es el primer paso para acompañar el funcionamiento de los espacios." },
  { title: "Una nueva mirada a los espacios de trabajo", date: "2026-11-10", categories: ["Innovación"], sector: "Corporativo", service: "Proyectos de inversión", image: "/images/services/planning.jpg", imageAlt: "Oficinas y espacios compartidos", excerpt: "Cómo pensar en las personas al planear la transformación de una instalación." },
  { title: "Cafetería: momentos que unen a un equipo", date: "2026-11-06", categories: ["Bienestar", "Nuestro equipo"], sector: "Corporativo", service: "Aseo integral y cafetería", image: "/images/services/interior.jpg", imageAlt: "Interior de un espacio de trabajo luminoso", excerpt: "La atención cercana también se construye en las pausas de cada jornada." },
  { title: "El uso responsable de los insumos", date: "2026-11-02", categories: ["Sostenibilidad", "Consejos prácticos"], sector: "Servicios", service: "Suministro de insumos", image: "/images/services/supplies.jpg", imageAlt: "Productos e insumos de limpieza", excerpt: "Planificar lo que necesitamos ayuda a organizar mejor el cuidado diario." },
  { title: "Fachadas que reflejan el cuidado interior", date: "2026-10-28", categories: ["Cuidado de espacios"], sector: "Inmobiliario", service: "Lavado de fachadas", image: "/images/services/building.jpg", imageAlt: "Fachada de un edificio", excerpt: "La presentación exterior forma parte de la experiencia de quienes visitan un espacio." },
  { title: "Aprender y crecer en equipo", date: "2026-10-24", categories: ["Nuestro equipo", "Bienestar"], sector: "Servicios", service: "Facility Services", image: team, imageAlt: "Personas reunidas en su lugar de trabajo", excerpt: "Compartir experiencias abre oportunidades para fortalecer nuestras habilidades." },
  { title: "Cuidar el agua comienza con la planeación", date: "2026-10-20", categories: ["Sostenibilidad"], sector: "Institucional", service: "Gestión de tanques y almacenamiento de agua", image: "/images/services/water.jpg", imageAlt: "Agua en movimiento", excerpt: "Una invitación a pensar en los recursos que acompañan nuestra operación." },
  { title: "Bienvenidos a un espacio de ideas y novedades", date: "2026-10-15", categories: ["Noticias", "Innovación"], sector: "Empresarial", service: "Experiencia 360°", image: "/images/services/planning.jpg", imageAlt: "Espacio corporativo abierto y luminoso", excerpt: "Un punto de encuentro para hablar de personas, servicios y espacios." },
];

// Identificadores estables; contenido ilustrativo para sustituir por el futuro CRUD.
export const blogPosts: BlogPost[] = drafts.map((post, index) => ({
  ...post,
  id: `6f2e89a1-4c73-4d95-8b26-${String(index + 1).padStart(12, "0")}`,
  body: [
    { heading: "Una mirada al día a día", paragraphs: [post.excerpt, "Cada organización vive sus espacios de una forma distinta. Escuchar a quienes los utilizan permite reconocer necesidades, organizar prioridades y pensar en una atención que acompañe la operación diaria."] },
    { heading: "El valor de planear juntos", paragraphs: ["Un buen punto de partida es observar el entorno y conversar con el equipo. A partir de esa información es posible proponer actividades, definir responsabilidades y revisar los recursos disponibles.", "El seguimiento ayuda a reconocer qué funciona y qué puede ajustarse. Las pequeñas mejoras, compartidas con las personas involucradas, forman parte del cuidado continuo de los espacios."] },
    { heading: "Personas en el centro", paragraphs: ["Más allá de las tareas, el servicio se construye con relaciones de respeto, comunicación y colaboración. Este contenido es ilustrativo y será reemplazado por los artículos definitivos del equipo de Eminser."] },
  ],
}));

export const blogCategories = [...new Set(blogPosts.flatMap((post) => post.categories))].sort((a, b) => a.localeCompare(b, "es"));
export function formatBlogDate(date: string) {
  return new Intl.DateTimeFormat("es-CO", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));
}
export function normalizeBlogSearch(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es").trim();
}
