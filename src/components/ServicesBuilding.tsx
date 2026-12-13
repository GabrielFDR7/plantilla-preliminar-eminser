import { useRef, useState, type KeyboardEvent } from "react";
import {
  ArrowRight, BugOff, Coffee, MousePointerClick, ShieldCheck, Sparkles, Sprout, Wrench,
  type LucideIcon,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import buildingRender from "@/assets/facilities-building-render.png";

type ServiceId = "aseo" | "cafeteria" | "mantenimiento" | "jardineria" | "fumigacion";

type Service = {
  id: ServiceId;
  short: string;
  title: string;
  zone: string;
  icon: LucideIcon;
  paragraphs: string[];
  callout?: string;
};

const SERVICES: Service[] = [
  {
    id: "aseo",
    short: "Aseo",
    title: "Servicio de Aseo",
    zone: "Oficinas y áreas comunes",
    icon: Sparkles,
    paragraphs: [
      "Suministramos personal seleccionado, capacitado en técnicas de aseo, manejo adecuado de residuos sólidos, entre otras, debidamente uniformado, con sus elementos básicos de protección personal que hacen la actividad más segura, con productos, elementos y equipos de última tecnología que garantizan la conservación y mantenimiento de las áreas.",
      "También prestamos asesorías para la recuperación y mantenimiento de las diferentes superficies.",
    ],
  },
  {
    id: "cafeteria",
    short: "Cafetería",
    title: "Servicio de Cafetería",
    zone: "Primer piso",
    icon: Coffee,
    paragraphs: [
      "Para este servicio seleccionamos personal con un alto grado de servicio, capacitado en atención al cliente, etiqueta, protocolo, manejo adecuado de residuos sólidos y manipulación de alimentos.",
      "Utilizamos insumos como el café de impacto social, derivado en su mayoría de criterios sostenibles o negocios verdes que incorporan prácticas con enfoque ambiental, social y comunitario, desarrollados por poblaciones en situación de vulnerabilidad. También utilizamos grecas ecológicas que ayudan al cuidado del medio ambiente.",
    ],
  },
  {
    id: "mantenimiento",
    short: "Mantenimiento",
    title: "Servicio de Mantenimiento",
    zone: "Cubierta e instalaciones",
    icon: Wrench,
    paragraphs: [
      "Contamos con un Departamento Operativo y con aliados especializados en obras civiles de gran impacto, así como asesoría e interventoría en construcción, remodelación, mantenimiento y reparaciones locativas menores especializadas.",
      "También ofrecemos servicios básicos de mantenimientos en electricidad, plomería y reparaciones locativas básicas.",
    ],
  },
  {
    id: "jardineria",
    short: "Jardinería",
    title: "Servicio de Jardinería",
    zone: "Zonas verdes",
    icon: Sprout,
    paragraphs: [
      "Contamos con personal capacitado e idóneo en el mantenimiento básico y recuperación de zonas verdes, plantas y jardines con aplicación de fertilizantes de uso común, así como trasplante y reemplazo de plantas, utilizando maquinaria especializada.",
    ],
  },
  {
    id: "fumigacion",
    short: "Fumigación",
    title: "Servicio de Fumigación, Desinfección Ambiental y Desratización",
    zone: "Sótanos y áreas técnicas",
    icon: BugOff,
    paragraphs: [
      "Contamos con personal capacitado e idóneo en prevención, control de plagas y según la necesidad, usamos métodos como la aspersión o micro nebulización. Para este servicio utilizamos insumos que no generan riesgos para la salud humana. Hacemos control de roedores con colocación de cebos o gel según el caso y suministramos las trampas si el cliente lo requiere.",
    ],
    callout:
      "Para la aplicación de estos servicios contamos con el concepto favorable expedido por la Secretaría de Salud.",
  },
];

// Posiciones porcentuales sobre el render; mantienen su ubicación al redimensionar.
const MARKERS: Record<ServiceId, { x: number; y: number }> = {
  mantenimiento: { x: 58, y: 10 },
  aseo: { x: 64, y: 38 },
  cafeteria: { x: 75, y: 64 },
  jardineria: { x: 14, y: 72 },
  fumigacion: { x: 58, y: 86 },
};

export function ServicesBuilding() {
  const [active, setActive] = useState<ServiceId>("aseo");
  const [explored, setExplored] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (id: ServiceId) => {
    setActive(id);
    setExplored(true);
  };

  const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = SERVICES.length - 1;
    let next: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = index === last ? 0 : index + 1;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = index === 0 ? last : index - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    if (next === null) return;
    e.preventDefault();
    select(SERVICES[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
      {/* Building */}
      <div className="self-start rounded-3xl border border-border/60 bg-[#f1f3f6] overflow-hidden shadow-[0_16px_48px_-24px_rgba(37,53,114,0.25)]">
        <BuildingIllustration active={active} explored={explored} onSelect={select} />
      </div>

      {/* Detail */}
      <div className="flex flex-col">
        <p className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <MousePointerClick className="w-4 h-4 text-primary flex-shrink-0" />
          Selecciona un punto del edificio para explorar el servicio.
        </p>

        <div role="tablist" aria-label="Servicios" className="flex flex-wrap gap-2 mb-5">
          {SERVICES.map((s, i) => {
            const isActive = active === s.id;
            return (
              <button
                key={s.id}
                ref={(el) => { tabRefs.current[i] = el; }}
                type="button"
                role="tab"
                id={`servicio-tab-${s.id}`}
                aria-selected={isActive}
                aria-controls={`servicio-panel-${s.id}`}
                tabIndex={isActive ? 0 : -1}
                onMouseEnter={() => select(s.id)}
                onClick={() => select(s.id)}
                onKeyDown={(e) => onTabKeyDown(e, i)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border pl-1.5 pr-3.5 py-1.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card",
                  isActive
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border/70 bg-background text-muted-foreground hover:text-foreground hover:border-primary/40",
                )}
              >
                <span
                  className={cn(
                    "grid place-items-center w-6 h-6 rounded-full text-[11px] font-bold transition-colors duration-200",
                    isActive ? "bg-primary-foreground/20 text-primary-foreground" : "bg-primary/10 text-primary",
                  )}
                >
                  {i + 1}
                </span>
                {s.short}
              </button>
            );
          })}
        </div>

        <div className="flex flex-1 flex-col justify-center rounded-3xl border border-border/60 bg-background p-8 sm:p-10 shadow-[0_1px_3px_0_rgba(0,0,0,0.04)]">
          {/* All panels share one grid cell so the card keeps the height of the longest one. */}
          <div className="grid">
            {SERVICES.map((s) => {
              const isActive = active === s.id;
              return (
                <div
                  key={s.id}
                  id={`servicio-panel-${s.id}`}
                  role="tabpanel"
                  aria-labelledby={`servicio-tab-${s.id}`}
                  className={cn(
                    "col-start-1 row-start-1 transition-[opacity,transform,visibility] duration-300 ease-out",
                    isActive ? "opacity-100 translate-y-0" : "invisible opacity-0 translate-y-1.5",
                  )}
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <s.icon className="w-5 h-5 text-primary" />
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-primary">{s.zone}</p>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground" style={{ lineHeight: "1.2" }}>
                    {s.title}
                  </h3>

                  {s.paragraphs.map((p) => (
                    <p key={p} className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed" style={{ textWrap: "pretty" }}>
                      {p}
                    </p>
                  ))}

                  {s.callout && (
                    <div className="mt-5 flex items-start gap-3 rounded-xl bg-primary/10 border border-primary/20 p-4">
                      <ShieldCheck className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-foreground font-medium leading-relaxed">{s.callout}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <Link
            to="/contacto"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
          >
            Solicita una cotización
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ─── Render arquitectónico con puntos interactivos ─── */
function BuildingIllustration({ active, explored, onSelect }: {
  active: ServiceId;
  explored: boolean;
  onSelect: (id: ServiceId) => void;
}) {
  return (
    <div className="relative isolate">
      <img src={buildingRender} alt="Render arquitectónico en corte de un edificio corporativo con oficinas, cafetería, jardines, cubierta técnica y sótano" width={1122} height={1402} loading="lazy" className="block h-auto w-full select-none" draggable={false} />
      <div role="group" aria-label="Zonas interactivas del edificio">
        {SERVICES.map((service, index) => {
          const marker = MARKERS[service.id];
          const selected = active === service.id;
          return (
            <button key={service.id} type="button" aria-label={`Explorar ${service.short}: ${service.zone}`} aria-pressed={selected} aria-controls={`servicio-panel-${service.id}`} onMouseEnter={() => onSelect(service.id)} onFocus={() => onSelect(service.id)} onClick={() => onSelect(service.id)} style={{ left: `${marker.x}%`, top: `${marker.y}%` }} className={cn("absolute z-10 flex size-11 sm:size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white text-sm font-bold shadow-[0_4px_18px_rgba(0,0,0,0.25)] transition-[background-color,box-shadow] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/40 focus-visible:ring-offset-2", selected ? "bg-brand text-white ring-4 ring-white/60" : "bg-white/95 text-brand hover:bg-brand hover:text-white")}>
              <span>{index + 1}</span>
              {selected && explored && <span className="pointer-events-none absolute bottom-full left-1/2 mb-3 -translate-x-1/2 whitespace-nowrap rounded-lg bg-white px-3 py-2 text-xs font-semibold text-brand shadow-lg">{service.short}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
