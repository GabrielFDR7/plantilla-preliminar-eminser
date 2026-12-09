export type EmployeeEvent = { id: string; title: string; date: string; time: string; duration: string; category: "Capacitación" | "Bienestar" | "Inducción"; location: string; description: string };

// Fuente de datos provisional. Sustituir por los eventos de Google Calendar.
export const employeeEvents: EmployeeEvent[] = [
  { id: "ev-01", title: "Inducción al equipo Eminser", date: "2026-12-10", time: "08:00", duration: "1 hora", category: "Inducción", location: "Sesión virtual · Ejemplo", description: "Un espacio de bienvenida para conocer la organización y los canales de atención al trabajador." },
  { id: "ev-02", title: "Buenas prácticas de aseo", date: "2026-12-12", time: "09:00", duration: "1 hora", category: "Capacitación", location: "Sede de formación · Ejemplo", description: "Jornada de aprendizaje sobre organización de rutinas y cuidado de los espacios." },
  { id: "ev-03", title: "Pausas activas y autocuidado", date: "2026-12-15", time: "10:00", duration: "30 minutos", category: "Bienestar", location: "Sesión virtual · Ejemplo", description: "Actividades para acompañar el bienestar y promover hábitos de autocuidado en la jornada." },
  { id: "ev-04", title: "Uso responsable de insumos", date: "2026-12-17", time: "08:30", duration: "1 hora", category: "Capacitación", location: "Sesión virtual · Ejemplo", description: "Recomendaciones de organización, uso y almacenamiento de insumos de servicio." },
  { id: "ev-05", title: "Encuentro de equipos", date: "2026-12-17", time: "15:00", duration: "1 hora", category: "Bienestar", location: "Sede administrativa · Ejemplo", description: "Un espacio de encuentro para compartir experiencias y reconocer aprendizajes." },
  { id: "ev-06", title: "Atención y vocación de servicio", date: "2026-12-21", time: "09:00", duration: "1 hora", category: "Capacitación", location: "Sesión virtual · Ejemplo", description: "Conversación sobre comunicación, trabajo en equipo y atención cercana." },
  { id: "ev-07", title: "Bienvenida al nuevo año", date: "2027-01-07", time: "08:00", duration: "1 hora", category: "Inducción", location: "Sesión virtual · Ejemplo", description: "Espacio de bienvenida y orientación para el inicio del año." },
  { id: "ev-08", title: "Cuidado de zonas verdes", date: "2027-01-14", time: "09:00", duration: "2 horas", category: "Capacitación", location: "Sede de formación · Ejemplo", description: "Jornada de referencia sobre cuidado y mantenimiento de jardines." },
];
