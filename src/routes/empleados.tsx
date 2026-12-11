import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { FileText, ExternalLink } from "lucide-react";
import { SiteNavigation } from "@/components/SiteNavigation";
import { SiteFooter } from "@/components/SiteFooter";
import { EmployeeCalendar } from "@/components/EmployeeCalendar";
import team from "@/assets/social-impact.jpg";

export const Route = createFileRoute("/empleados")({
  component: EmployeesPage,
  head: () => ({ meta: [{ title: "Empleados actuales | Eminser" }, { name: "description", content: "Consulta documentos, servicios electrónicos, actividades y preguntas frecuentes en el espacio de empleados de Eminser." }] }),
});

type EmployeeResource = { id: string; title: string; type: "pdf"; url: string } | { id: string; title: string; type: "certificate"; programId: string };
const resources: EmployeeResource[] = [
  { id: "manual-usuario", title: "Manual de Usuario", type: "pdf", url: "/empleados/manual-usuario.pdf" },
  { id: "guia-trabajador", title: "Guía del trabajador", type: "pdf", url: "/empleados/guia-trabajador.pdf" },
  { id: "certificado-laboral", title: "Certificado laboral", type: "certificate", programId: "errcl" },
  { id: "comprobante-pago", title: "Comprobante de pago", type: "certificate", programId: "enrco" },
  { id: "ingresos-retenciones", title: "Certificado de ingresos y retenciones", type: "certificate", programId: "enrcr" },
  { id: "manual-ejemplo", title: "Manual Ejemplo", type: "pdf", url: "/empleados/manual-ejemplo.pdf" },
];
const questions = [
  { question: "¿Dónde encuentro mis manuales y guías?", answer: "En Servicios Electrónicos encontrarás los documentos disponibles. Selecciona un manual para consultarlo en el visor de esta página." },
  { question: "¿Cómo puedo abrir o descargar un documento?", answer: "Selecciona un PDF y utiliza los botones Abrir PDF o Descargar PDF del panel derecho. Si el visor no está disponible en tu dispositivo, puedes abrir el archivo en otra pestaña." },
  { question: "¿Cómo accedo a los certificados?", answer: "Selecciona el certificado que necesitas y se abrirá automáticamente en otra pestaña. Si no se abre, revisa que tu navegador permita las ventanas emergentes de este sitio." },
  { question: "¿Qué hago si un documento no carga?", answer: "Comprueba tu conexión y prueba el botón Abrir PDF. También puedes descargarlo para consultarlo desde el lector de documentos de tu dispositivo." },
  { question: "¿Dónde puedo consultar las capacitaciones?", answer: "En Nuestro calendario puedes navegar entre meses y seleccionar una fecha. Los días con un punto tienen eventos; despliega cada evento para consultar su horario, ubicación y descripción." },
  { question: "¿Cómo regreso a todos los eventos del mes?", answer: "Pulsa Ver todo el mes en el panel de eventos. También puedes volver a pulsar el día seleccionado para quitar el filtro de fecha." },
  { question: "¿Los eventos que aparecen ya están confirmados?", answer: "Por ahora, las fechas y actividades son ejemplos para revisar el diseño. La agenda oficial se incorporará cuando se conecte el calendario de Eminser." },
  { question: "¿Puedo usar el portal desde mi celular?", answer: "Sí. El portal se adapta a pantallas pequeñas. Para leer un documento con mayor comodidad, utiliza Abrir PDF y amplíalo en el visor de tu dispositivo." },
];

async function openCertificate(programId: string) {
  // La pestaña se abre antes de la consulta para que el navegador no la bloquee.
  const tab = window.open("", "_blank");
  if (!tab) throw new Error("Ventana emergente bloqueada");
  tab.opener = null;
  try {
    const params = new URLSearchParams({ context: "OasisCom2", programId, apiCompanyId: "900", retrive: "true", apiShowNavbar: "true" });
    const response = await fetch(`https://app.oasiscom.com/ExternalViewer/GenerateEncryptedUrl?${params}`);
    const url = (await response.text()).trim();
    if (!response.ok || !url.startsWith("https://app.oasiscom.com/")) throw new Error("Enlace no válido");
    tab.location.replace(url);
  } catch (error) {
    tab.close();
    throw error;
  }
}

function ElectronicServices() {
  const [active, setActive] = useState(resources.find((resource) => resource.type === "pdf")!);
  const [certificateError, setCertificateError] = useState(false);
  const handleCertificate = (programId: string) => {
    setCertificateError(false);
    openCertificate(programId).catch(() => setCertificateError(true));
  };
  return (
    <section id="servicios-electronicos" aria-labelledby="electronic-title" className="py-16 sm:py-20">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mb-10"><p className="text-sm font-semibold uppercase tracking-widest text-primary mb-3">Tu información, a la mano</p><h2 id="electronic-title" className="text-3xl sm:text-4xl font-bold tracking-tight">Servicios Electrónicos</h2><p className="mt-4 text-lg text-muted-foreground">Selecciona un documento para visualizarlo o genera tus certificados.</p></div>
        <div className="grid lg:grid-cols-[300px_minmax(0,1fr)] gap-6 sm:gap-8 items-start">
          <div className="space-y-3" role="group" aria-label="Documentos y certificados para empleados">
            {resources.map((resource) => {
              const content = <><span className="flex items-center gap-3"><FileText aria-hidden="true" className="size-5 shrink-0" /><span>{resource.title}<span className={`block mt-1 text-xs font-normal ${resource.type === "pdf" && active.id === resource.id ? "text-white/75" : "text-muted-foreground"}`}>{resource.type === "pdf" ? "Documento PDF · Ejemplo" : "Certificado · Nueva pestaña"}</span></span></span>{resource.type === "certificate" && <ExternalLink aria-hidden="true" className="size-4 shrink-0" />}</>;
              const style = `w-full flex items-center justify-between gap-3 rounded-xl border px-5 py-5 text-left font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${resource.type === "pdf" && active.id === resource.id ? "bg-brand text-white border-brand" : "bg-card border-border text-foreground hover:border-primary hover:bg-secondary"}`;
              return resource.type === "pdf" ? <button key={resource.id} type="button" onClick={() => setActive(resource)} aria-pressed={active.id === resource.id} aria-controls="employee-pdf-viewer" className={style}>{content}</button> : <button key={resource.id} type="button" onClick={() => handleCertificate(resource.programId)} className={style}>{content}</button>;
            })}
            {certificateError && <p role="alert" className="text-sm font-medium text-destructive">No pudimos abrir el certificado. Permite las ventanas emergentes e inténtalo de nuevo.</p>}
            <p className="pt-2 text-xs text-muted-foreground leading-relaxed">Los manuales y guías son documentos de ejemplo para revisión.</p>
          </div>
          <div id="employee-pdf-viewer" className="min-w-0 rounded-2xl overflow-hidden border border-border bg-card">
            <div className="flex flex-wrap items-center justify-between gap-4 p-5 border-b border-border"><h3 className="text-lg font-semibold" aria-live="polite">{active.title}</h3><div className="flex flex-wrap gap-3"><a href={active.url} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-border px-4 py-2 text-sm font-semibold hover:bg-muted">Abrir PDF<span className="sr-only"> (nueva pestaña)</span></a><a href={active.url} download className="rounded-lg bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold hover:bg-primary/90">Descargar PDF</a></div></div>
            <iframe key={active.id} src={active.url} title={`Visor de PDF: ${active.title}`} className="w-full h-[560px] sm:h-[720px] bg-muted" />
            <p className="p-4 text-sm text-muted-foreground">Si tu dispositivo no muestra el documento, utiliza <a href={active.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-4">Abrir PDF en otra pestaña</a>.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function EmployeesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNavigation />
      <main>
        <header className="relative">
          <img src={team} alt="Equipo de trabajadores sonrientes en sus instalaciones" width={1280} height={960} className="w-full h-[480px] sm:h-[560px] object-cover object-center" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand/30 to-transparent" />
          <div className="absolute inset-0 max-w-7xl mx-auto px-5 sm:px-8 flex items-end pb-10 sm:items-center sm:pb-0"><div className="max-w-xl rounded-[2rem] rounded-bl-lg bg-white/95 p-7 sm:p-10 text-[#1c2546] shadow-lg"><p className="text-sm font-semibold uppercase tracking-widest text-brand mb-4">Empleados Actuales</p><h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">Tu equipo. Tu espacio.</h1><p className="mt-5 text-base sm:text-lg text-[#58627a] leading-relaxed">Aquí encuentras documentos, servicios y actividades para acompañarte en tu día a día en Eminser.</p></div></div>
        </header>
        <ElectronicServices />
        <EmployeeCalendar />
        <section aria-labelledby="faq-title" className="py-16 sm:py-20">
          <div className="max-w-4xl mx-auto px-5 sm:px-8"><div className="text-center mb-10"><p className="text-sm font-semibold uppercase tracking-widest text-primary mb-3">Estamos para orientarte</p><h2 id="faq-title" className="text-3xl sm:text-4xl font-bold tracking-tight">Preguntas Frecuentes</h2></div><div className="space-y-4">{questions.map((item) => <details key={item.question} className="rounded-2xl bg-card border border-border px-6 py-5"><summary className="cursor-pointer font-semibold text-base sm:text-lg">{item.question}</summary><p className="mt-4 text-base text-muted-foreground leading-relaxed">{item.answer}</p></details>)}</div></div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
