import { Award, ShieldCheck, Leaf, Lightbulb } from "lucide-react";

const certifications = [
  { id: "calidad", title: "Calidad", icon: Award, description: "Un enfoque orientado a la consistencia del servicio y la satisfacción de nuestros clientes." },
  { id: "hsiq", title: "HSIQ", icon: ShieldCheck, description: "El cuidado de las personas y las buenas prácticas como parte de la operación diaria." },
  { id: "ambiental", title: "Ambiental", icon: Leaf, description: "Una mirada responsable al uso de los recursos y al cuidado de nuestro entorno." },
  { id: "innovacion", title: "Innovación", icon: Lightbulb, description: "Nuevas ideas para evolucionar nuestros servicios y responder a los retos de cada organización." },
];

export function CorporateResponsibility() {
  return (
    <section id="responsabilidad-corporativa" aria-labelledby="responsabilidad-title" className="py-20 sm:py-28">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">Nuestro compromiso</p>
          <h2 id="responsabilidad-title" className="text-3xl sm:text-4xl font-bold tracking-tight">Responsabilidad Corporativa</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">El cuidado de las personas, los espacios y el entorno guía nuestra forma de trabajar.</p>
        </div>

        <section aria-labelledby="certificaciones-title">
          <div className="mb-8"><h3 id="certificaciones-title" className="text-2xl sm:text-3xl font-semibold tracking-tight">Certificaciones</h3><p className="mt-3 text-muted-foreground">Áreas de compromiso que acompañan nuestra gestión.</p></div>
          <div className="space-y-6">
            {certifications.map((item, index) => {
              const dark = index % 2 === 1;
              return (
                <article key={item.id} className={`grid md:grid-cols-[minmax(220px,0.8fr)_minmax(0,2fr)] overflow-hidden rounded-3xl border ${dark ? "bg-[#253572] text-white border-white/10" : "bg-card text-foreground border-border/60"}`}>
                  <div className={`flex flex-col items-center justify-center gap-4 p-8 sm:p-10 md:border-r ${dark ? "bg-white/5 border-white/10" : "bg-primary/5 border-border/60"}`}>
                    <span className="grid place-items-center size-28 sm:size-32 rounded-full bg-white text-[#253572] border border-black/10">
                      <item.icon aria-hidden="true" className="size-14 sm:size-16" strokeWidth={1.5} />
                    </span>
                    <span className="text-lg font-bold">{item.title}</span>
                    <span className={`text-xs ${dark ? "text-white/60" : "text-muted-foreground"}`}>Logo de referencia</span>
                  </div>
                  <div className="flex flex-col items-start justify-center p-8 sm:p-10 lg:p-12">
                    <h4 className="text-2xl sm:text-3xl font-semibold tracking-tight">{item.title}</h4>
                    <p className={`mt-4 max-w-3xl text-sm sm:text-base leading-relaxed ${dark ? "text-white/80" : "text-muted-foreground"}`}>{item.description}</p>
                    <a href={`/certificados/${item.id}-ejemplo.pdf`} target="_blank" rel="noopener noreferrer" aria-label={`Ver certificado de ${item.title}, PDF de ejemplo (abre en otra pestaña)`} className={`mt-7 inline-flex items-center justify-center rounded-xl border px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${dark ? "border-white/30 bg-white text-[#253572] hover:bg-white/90" : "border-transparent bg-[#253572] text-white hover:bg-[#253572]/90"}`}>Ver certificado</a>
                    <p className={`mt-3 text-xs ${dark ? "text-white/60" : "text-muted-foreground"}`}>PDF de ejemplo · Documento y logo definitivos pendientes de validación.</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

      </div>
    </section>
  );
}
