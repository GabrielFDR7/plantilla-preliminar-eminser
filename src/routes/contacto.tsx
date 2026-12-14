import teamImage from "@/assets/social-impact.jpg";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNavigation } from "@/components/SiteNavigation";
import { cities } from "@/data/cities";
import { serviceCategories } from "@/data/services";
import { sendContact } from "@/lib/contact";
import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { useState, type FormEvent } from "react";

export const Route = createFileRoute("/contacto")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Eminser | Solicita una cotización" },
      { name: "description", content: "Cuéntanos qué necesita tu organización y solicita una cotización de los servicios de Eminser." },
    ],
  }),
});

const fieldClass = "mt-2 block h-12 w-full rounded-lg border border-input bg-background px-4 text-base font-normal text-foreground outline-none transition-colors focus:border-primary focus-visible:ring-2 focus-visible:ring-ring/20";

function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    setStatus("sending");
    try {
      await sendContact({
        data: {
          name: String(values.get("nombre")),
          company: String(values.get("empresa")),
          phone: String(values.get("telefono")),
          email: String(values.get("email")),
          cityId: Number(values.get("ciudad")),
          service: String(values.get("servicio")),
        },
      });
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNavigation />
      <main className="mx-auto grid max-w-7xl gap-12 px-5 py-12 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-16">
        <div>
          <p className="mb-6 text-xs font-semibold uppercase tracking-widest text-primary">Contacto · Eminser</p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl" style={{ lineHeight: "1.12" }}>
            Cuéntanos de tu espacio.<br />
            <span className="font-serif font-normal italic text-primary">Nosotros lo cuidamos.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Déjanos tus datos y el servicio que te interesa. Nuestro equipo comercial te contactará para preparar la cotización.
          </p>
          <p className="mt-8 text-sm text-muted-foreground">¿Prefieres escribirnos?</p>
          <a href="https://wa.me/573168322534" target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 font-semibold text-primary hover:underline">
            <MessageCircle aria-hidden="true" className="size-5" />
            WhatsApp +57 316 832 2534
            <span className="sr-only"> (se abre en otra pestaña)</span>
          </a>
          <div className="mx-auto mt-10 hidden max-w-md overflow-hidden rounded-t-full bg-primary/10 lg:block">
            <img src={teamImage} alt="Equipo de servicios integrales en su lugar de trabajo" width={1280} height={960} className="aspect-square w-full object-cover" />
          </div>
        </div>

        <form onSubmit={handleSubmit} aria-labelledby="contact-form-title" className="self-start rounded-3xl border border-border/60 bg-card p-6 sm:p-10">
          <h2 id="contact-form-title" className="text-2xl font-bold tracking-tight">Solicita una cotización</h2>
          <p className="mt-2 text-sm text-muted-foreground">Todos los campos son obligatorios.</p>

          <div className="mt-8 grid gap-5 text-sm font-semibold sm:grid-cols-2">
            <label>
              Nombre completo
              <input name="nombre" autoComplete="name" required className={fieldClass} />
            </label>
            <label>
              Empresa
              <input name="empresa" autoComplete="organization" required className={fieldClass} />
            </label>
            <label>
              Teléfono
              <input name="telefono" type="tel" autoComplete="tel" required minLength={7} className={fieldClass} />
            </label>
            <label>
              Correo electrónico
              <input name="email" type="email" autoComplete="email" required className={fieldClass} />
            </label>
            <label className="sm:col-span-2">
              Ciudad
              <select name="ciudad" required defaultValue="" className={fieldClass}>
                <option value="" disabled>Selecciona una ciudad</option>
                {cities.map((city) => (
                  <option key={city.id} value={city.id}>{city.name}</option>
                ))}
              </select>
            </label>
            <label className="sm:col-span-2">
              Servicio de interés
              <select name="servicio" required defaultValue="" className={fieldClass}>
                <option value="" disabled>Selecciona un servicio</option>
                {serviceCategories.map((category) => (
                  <optgroup key={category.id} label={category.title}>
                    {category.services.map((service) => (
                      <option key={service.id} value={service.title}>{service.title}</option>
                    ))}
                  </optgroup>
                ))}
                <option value="Otro / no estoy seguro">Otro / no estoy seguro</option>
              </select>
            </label>
          </div>

          <button type="submit" disabled={status === "sending"} className="mt-8 w-full rounded-xl bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
            {status === "sending" ? "Enviando..." : "Enviar solicitud"}
          </button>

          <p role="status" className={`mt-4 text-sm font-medium ${status === "error" ? "text-destructive" : "text-primary"}`}>
            {status === "sent" && "¡Gracias! Recibimos tus datos y pronto te contactaremos."}
            {status === "error" && "No pudimos enviar tus datos. Inténtalo de nuevo en unos minutos."}
          </p>
        </form>
      </main>
      <SiteFooter />
    </div>
  );
}
