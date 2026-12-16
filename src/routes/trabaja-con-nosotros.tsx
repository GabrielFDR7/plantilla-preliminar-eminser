import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { SectionHeading } from "@/components/SectionHeading";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { CompanySelect } from "@/components/CompanySelect";
import { openOasisLink } from "@/lib/oasis";
import { CheckCircle2, Play } from "lucide-react";
import { SiteNavigation } from "@/components/SiteNavigation";
import { SiteFooter } from "@/components/SiteFooter";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import cleaning from "@/assets/hero-cleaning-navy.png";
import team from "@/assets/social-impact.jpg";
import worker from "@/assets/careers-worker-navy.png";

export const Route = createFileRoute("/trabaja-con-nosotros")({
  component: CareersPage,
  head: () => ({ meta: [{ title: "Eminser | Trabaja con nosotros" }, { name: "description", content: "Conoce los perfiles de Eminser y postula tu hoja de vida. Tu talento tiene un lugar en nuestro equipo." }] }),
});

const slides = [
  { image: cleaning, alt: "Profesional de aseo con uniforme azul en un espacio corporativo", title: "¡Haz brillar tu talento!", description: "En Eminser, lo que sabes hacer puede convertirse en una nueva oportunidad." },
  { image: team, alt: "Equipo de servicios integrales compartiendo en su lugar de trabajo", title: "Tu talento suma. Tu equipo te impulsa.", description: "Crece junto a personas que ponen dedicación y propósito en cada servicio." },
  { image: "/images/services/gardening.jpg", alt: "Plantas y elementos para el cuidado de jardines", title: "Cultiva nuevas oportunidades.", description: "Pon tus habilidades al servicio de espacios que generan bienestar." },
  { image: "/images/services/construction.jpg", alt: "Personal trabajando en un proyecto de infraestructura", title: "Construye tu próximo paso.", description: "Tu experiencia y tus ganas de aprender pueden abrir nuevos caminos." },
  { image: "/images/services/planning.jpg", alt: "Espacios de trabajo de una organización", title: "Aquí puedes aportar lo mejor de ti.", description: "Descubre los perfiles de nuestro equipo y da el primer paso para conocernos." },
];
const roles = [
  { title: "Operario(a) de aseo y cafetería", description: "Apoya la limpieza de instalaciones y la atención de cafetería, cuidando cada detalle del servicio.", image: cleaning, alt: "Profesional de aseo en instalaciones corporativas" },
  { title: "Coordinador(a) de TSA", description: "Acompaña la coordinación de actividades de trabajo seguro en alturas y la organización del equipo.", image: "/images/services/construction.jpg", alt: "Personal de infraestructura trabajando en equipo" },
  { title: "Supervisor(a) del servicio", description: "Orienta al equipo operativo y hace seguimiento a las actividades y necesidades del servicio.", image: team, alt: "Equipo de servicios integrales" },
  { title: "Jardinero(a) con o sin TSA", description: "Contribuye al mantenimiento de jardines y zonas verdes para conservar espacios llenos de vida.", image: "/images/services/gardening.jpg", alt: "Plantas y herramientas de jardinería" },
  { title: "Operario(a) auxiliar sin TSA", description: "Brinda apoyo en las actividades operativas y de cuidado de instalaciones según el servicio asignado.", image: team, alt: "Personas del equipo de servicios" },
  { title: "Operario(a) auxiliar con TSA", description: "Apoya labores operativas que incluyen actividades en alturas, según los requisitos de cada proceso.", image: "/images/services/building.jpg", alt: "Fachada de instalaciones corporativas" },
  { title: "Operario(a) de mantenimiento sin TSA", description: "Aporta sus habilidades al cuidado y mantenimiento de la infraestructura de los espacios.", image: "/images/services/construction.jpg", alt: "Trabajo de mantenimiento de infraestructura" },
  { title: "Operario(a) de mantenimiento con TSA", description: "Participa en labores de mantenimiento que requieren trabajo en alturas según el alcance del cargo.", image: "/images/services/building.jpg", alt: "Infraestructura de un edificio" },
  { title: "Perfiles administrativos", description: "Apoya los procesos de organización, gestión y atención que conectan a las personas con la operación.", image: "/images/services/planning.jpg", alt: "Oficinas y espacios de trabajo administrativo" },
];

function CareersHero() {
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update(); preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (!api || hovered || focused || reducedMotion) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) api.scrollNext();
    }, 3500);
    return () => window.clearInterval(timer);
  }, [api, hovered, focused, reducedMotion, selected]);
  useEffect(() => {
    if (!api) return;
    const update = () => setSelected(api.selectedScrollSnap());
    update(); api.on("select", update); api.on("reInit", update);
    return () => { api.off("select", update); api.off("reInit", update); };
  }, [api]);
  return (
    <section aria-label="Trabaja con nosotros" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setFocused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
      <Carousel setApi={setApi} opts={{ loop: true }} aria-label="Cinco imágenes para descubrir nuestro equipo">
        <CarouselContent className="ml-0">
          {slides.map((slide, index) => <CarouselItem key={slide.title} className="pl-0" aria-label={`Imagen ${index + 1} de 5`}><img src={slide.image} alt={slide.alt} width={1920} height={1088} loading={index === 0 ? "eager" : "lazy"} className="h-[max(700px,85svh)] sm:h-[max(760px,85svh)] lg:h-[max(780px,90svh)] w-full object-cover object-center" /></CarouselItem>)}
        </CarouselContent>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand/30 to-transparent" />
        <div className="pointer-events-none absolute inset-0 max-w-7xl mx-auto px-5 sm:px-8 flex items-end pb-28 sm:items-center sm:pb-12">
          <div className="max-w-xl rounded-[2rem] rounded-bl-lg bg-white/95 p-7 sm:p-10 shadow-lg text-[#1c2546]">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand mb-4">Trabaja con nosotros</p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">{slides[selected].title}</h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#58627a]">{slides[selected].description}</p>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-6 px-5 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <div className="flex items-center gap-1 rounded-full bg-white/95 px-3">
            {slides.map((slide, index) => <button key={slide.title} type="button" onClick={() => api?.scrollTo(index)} aria-label={`Ver foto ${index + 1}`} aria-pressed={selected === index} className="flex size-9 items-center justify-center rounded-full focus-visible:ring-2 focus-visible:ring-brand"><span className={`h-2 rounded-full ${selected === index ? "w-5 bg-brand" : "w-2 bg-brand/25"}`} /></button>)}
          </div>
        </div>
      </Carousel>
    </section>
  );
}

function StoryVideoButton({ title, light = false }: { title: string; light?: boolean }) {
  return (
    <div className="mt-auto pt-8 text-center">
      <Dialog>
        <DialogTrigger asChild>
          <button type="button" aria-label={`Ver video: ${title}`} className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold transition-colors ${light ? "bg-white text-brand hover:bg-white/90" : "bg-primary text-primary-foreground hover:bg-primary/90"}`}><Play aria-hidden="true" className="size-4" />Ver Video</button>
        </DialogTrigger>
        <DialogContent className="w-[calc(100%_-_2rem)] rounded-2xl">
          <DialogHeader><DialogTitle className="pr-6 leading-relaxed">{title}</DialogTitle><DialogDescription>El video de esta historia estará disponible próximamente.</DialogDescription></DialogHeader>
          <div className="flex aspect-video items-center justify-center rounded-xl bg-muted"><Play aria-hidden="true" className="size-12 text-primary" /></div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function CareersPage() {
  const [company, setCompany] = useState("900");
  const [applicationError, setApplicationError] = useState(false);
  const apply = () => {
    setApplicationError(false);
    openOasisLink("erpst", company, "resource").catch(() => setApplicationError(true));
  };
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNavigation />
      <main>
        <CareersHero />
        <section aria-labelledby="perfil-title" className="pt-16 pb-8 sm:pt-20 sm:pb-10">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid lg:grid-cols-2 overflow-hidden rounded-3xl bg-card border border-border/60">
              <div className="p-8 sm:p-12 lg:p-14 self-center">
                <SectionHeading id="perfil-title" title="El perfil Eminser" subtitle="Personas con vocación de servicio y ganas de crecer." />
                <ul className="mt-7 space-y-4 text-muted-foreground">{["Responsabilidad y respeto por los demás.", "Actitud de servicio y trabajo en equipo.", "Ganas de aprender y aportar cada día."].map((trait) => <li key={trait} className="flex gap-3"><CheckCircle2 className="size-5 mt-0.5 shrink-0 text-primary" aria-hidden="true" />{trait}</li>)}</ul>
              </div>
              <img src={worker} alt="Imagen ilustrativa de un trabajador con uniforme azul y el pulgar arriba" width={1672} height={941} loading="lazy" className="h-full min-h-80 max-h-[620px] w-full object-cover object-right" />
            </div>
          </div>
        </section>

        <section id="vacantes" aria-labelledby="postulate-title" className="pt-10 pb-8 sm:pt-12 sm:pb-10 bg-muted/40">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <SectionHeading id="postulate-title" title="Postúlate" subtitle="Elige tu empresa, encuentra tu perfil y comparte tu hoja de vida." className="mb-8" />
            <div className="mb-12 flex flex-col items-center text-left"><CompanySelect value={company} onChange={(value) => { setCompany(value); setApplicationError(false); }} />
              {applicationError && <p role="alert" className="mt-4 text-sm font-medium text-destructive">No pudimos abrir el formulario. Permite las ventanas emergentes e inténtalo de nuevo.</p>}</div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {roles.map((role) => <article key={role.title} className="overflow-hidden rounded-2xl bg-card border border-border/60 flex flex-col">
                <img src={role.image} alt={role.alt} width={1000} height={640} loading="lazy" className="w-full h-56 object-cover" />
                <div className="flex flex-col items-start flex-1 p-7 sm:p-8"><h3 className="text-xl font-semibold tracking-tight">{role.title}</h3><p className="mt-4 mb-7 text-base leading-relaxed text-muted-foreground">{role.description}</p><button type="button" onClick={apply} disabled={!company} aria-label={`Postúlate como ${role.title} (abre en otra pestaña)`} className="mt-auto rounded-xl bg-primary px-5 py-3 text-primary-foreground text-sm font-bold hover:bg-primary/90 transition-colors disabled:cursor-not-allowed disabled:opacity-50">Postúlate acá</button></div>
              </article>)}
            </div>
            <p className="mt-6 text-center text-xs text-muted-foreground">Perfiles de referencia, sujetos a disponibilidad. TSA: trabajo seguro en alturas.</p>
          </div>
        </section>

        <section aria-labelledby="historias-title" className="pt-10 pb-20 sm:pt-12 sm:pb-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <SectionHeading id="historias-title" title="Historias que inspiran" subtitle="Personas que encuentran nuevas oportunidades para crecer." className="mb-12" />
            <div className="space-y-8">
              <article className="grid md:grid-cols-2 overflow-hidden rounded-3xl bg-card border border-border/60">
                <img src={team} alt="Equipo de trabajo en una imagen de referencia" width={1280} height={960} loading="lazy" className="w-full h-full min-h-80 object-cover" />
                <div className="p-8 sm:p-12 flex flex-col h-full"><p className="text-sm text-primary font-semibold">Historia de ejemplo</p><h3 className="mt-4 text-2xl sm:text-3xl font-semibold tracking-tight">Un nuevo comienzo, un equipo a tu lado</h3><p className="mt-6 text-muted-foreground leading-relaxed">Dar el primer paso en un nuevo trabajo puede despertar muchas preguntas. En esta historia imaginamos a una persona que encuentra en sus compañeros apoyo para aprender, confianza para preguntar y un lugar donde aportar sus habilidades.</p><p className="mt-4 text-muted-foreground leading-relaxed">Con cada jornada, las pequeñas experiencias se convierten en aprendizajes y en motivos para seguir creciendo.</p><StoryVideoButton title="Un nuevo comienzo, un equipo a tu lado" /></div>
              </article>
              <article className="grid md:grid-cols-2 overflow-hidden rounded-3xl bg-[#405386] text-white">
                <div className="p-8 sm:p-12 flex flex-col h-full order-2 md:order-1"><p className="text-sm text-white/80 font-semibold">Historia de ejemplo</p><h3 className="mt-4 text-2xl sm:text-3xl font-semibold tracking-tight">Aprender para abrir nuevos caminos</h3><p className="mt-6 text-white/85 leading-relaxed">Este relato ilustrativo acompaña a alguien que descubre nuevas fortalezas al asumir los retos del día a día. La dedicación, la curiosidad y el trabajo en equipo le ayudan a mirar su futuro con nuevas posibilidades.</p><p className="mt-4 text-white/85 leading-relaxed">Una historia sobre el valor de aprender de otros y compartir lo que sabemos para avanzar juntos.</p><StoryVideoButton title="Aprender para abrir nuevos caminos" light /></div>
                <img src={cleaning} alt="Profesional de servicios en una imagen de referencia" width={1920} height={1088} loading="lazy" className="w-full h-full min-h-80 object-cover object-right order-1 md:order-2" />
              </article>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
