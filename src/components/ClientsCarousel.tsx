import { SectionHeading } from "@/components/SectionHeading";

// Marcas ficticias de referencia. Sustituir por los logos autorizados de clientes.
const clients = [
  { name: "Horizonte", logo: "horizonte" },
  { name: "Andino", logo: "andino" },
  { name: "Central", logo: "central" },
  { name: "Aurora", logo: "aurora" },
  { name: "Prisma", logo: "prisma" },
  { name: "Albor", logo: "albor" },
  { name: "Nova", logo: "nova" },
  { name: "Norte", logo: "norte" },
];

export function ClientsCarousel() {
  return (
    <section id="clientes" aria-labelledby="clientes-title" className="py-16 sm:py-20 bg-card border-y border-border/40">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <SectionHeading id="clientes-title" title="Nuestros clientes" subtitle="Relaciones que se construyen con confianza y servicio." className="mb-10 sm:mb-14" />
      </div>
      <div className="clients-marquee relative overflow-hidden py-4" role="region" aria-label="Carrusel automático de ocho logos de ejemplo">
        <div className="clients-marquee-track flex w-max">
          {[false, true].map((duplicate) => <ul key={String(duplicate)} aria-hidden={duplicate || undefined} className={`clients-marquee-group flex shrink-0 items-stretch gap-4 pr-4 sm:gap-6 sm:pr-6 ${duplicate ? "clients-marquee-copy" : ""}`}>
            {clients.map((client) => <li key={client.logo} className="clients-logo-card flex h-28 sm:h-32 w-60 sm:w-72 shrink-0 items-center justify-center rounded-xl border border-border bg-card p-3 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-md">
              <img src={`/images/clients/${client.logo}.svg`} alt={duplicate ? "" : `${client.name}, logo de ejemplo`} width={280} height={90} loading="lazy" className="clients-logo-image h-full w-full object-contain object-center grayscale opacity-65 transition-[filter,opacity] duration-300" />
            </li>)}
          </ul>)}
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-24 lg:w-32 bg-gradient-to-r from-card to-transparent" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-24 lg:w-32 bg-gradient-to-l from-card to-transparent" />
      </div>
    </section>
  );
}
