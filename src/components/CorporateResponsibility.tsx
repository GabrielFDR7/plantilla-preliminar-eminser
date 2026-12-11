import { SectionHeading } from "@/components/SectionHeading";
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
        <SectionHeading id="responsabilidad-title" title="Responsabilidad Corporativa" subtitle="Compromiso con las personas, la calidad y el entorno." className="mb-14" />

        <section aria-labelledby="certificaciones-title">
          <h3 id="certificaciones-title" className="mb-8 text-center text-2xl font-semibold tracking-tight">Certificaciones</h3>
          <div className="space-y-6">
            {certifications.map((item, index) => {
              const alternate = index % 2 === 1;
              return (
                <article key={item.id} className={`grid md:grid-cols-[minmax(220px,0.8fr)_minmax(0,2fr)] overflow-hidden rounded-3xl border ${alternate ? "bg-[#f0f1f3]" : "bg-card"} text-foreground border-border/60`}>
                  <div className={`flex flex-col items-center justify-center gap-4 p-8 sm:p-10 md:border-r ${alternate ? "bg-black/[0.025]" : "bg-primary/5"} border-border/60`}>
                    <span className="grid place-items-center size-28 sm:size-32 rounded-full bg-white text-[#253572] border border-black/10">
                      <item.icon aria-hidden="true" className="size-14 sm:size-16" strokeWidth={1.5} />
                    </span>
                    <span className="text-lg font-bold">{item.title}</span>

                  </div>
                  <div className="flex flex-col items-start justify-center p-8 sm:p-10 lg:p-12">
                    <h4 className="text-2xl sm:text-3xl font-semibold tracking-tight">{item.title}</h4>
                    <p className="mt-4 max-w-3xl text-sm sm:text-base leading-relaxed text-muted-foreground">{item.description}</p>
                    <a href={`/certificados/${item.id}-ejemplo.pdf`} target="_blank" rel="noopener noreferrer" aria-label={`Ver certificado de ${item.title}, PDF de ejemplo (abre en otra pestaña)`} className={`mt-7 inline-flex items-center justify-center rounded-xl border px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 border-transparent bg-[#253572] text-white hover:bg-[#253572]/90`}>Ver certificado</a>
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
