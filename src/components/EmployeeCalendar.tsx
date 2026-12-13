import { SectionHeading } from "@/components/SectionHeading";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Clock, MapPin } from "lucide-react";
import { employeeEvents } from "@/data/employee-events";

const dateLabel = (value: string) => new Intl.DateTimeFormat("es-CO", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}T12:00:00Z`));
const monthLabel = (year: number, month: number) => new Intl.DateTimeFormat("es-CO", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(Date.UTC(year, month, 1)));
const dateKey = (year: number, month: number, day: number) => `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

export function EmployeeCalendar() {
  const [month, setMonth] = useState({ year: 2026, month: 11 });
  const [today, setToday] = useState("2026-12-09");
  const [selected, setSelected] = useState<string | null>(null);
  useEffect(() => {
    const current = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Bogota", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
    setToday(current); setMonth({ year: Number(current.slice(0, 4)), month: Number(current.slice(5, 7)) - 1 });
  }, []);
  const changeMonth = (offset: number) => {
    const next = new Date(Date.UTC(month.year, month.month + offset, 1));
    setMonth({ year: next.getUTCFullYear(), month: next.getUTCMonth() }); setSelected(null);
  };
  const prefix = dateKey(month.year, month.month, 1).slice(0, 7);
  const monthEvents = employeeEvents.filter((event) => event.date.startsWith(prefix)).sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));
  const shownEvents = selected ? monthEvents.filter((event) => event.date === selected) : monthEvents;
  const days = new Date(Date.UTC(month.year, month.month + 1, 0)).getUTCDate();
  const offset = (new Date(Date.UTC(month.year, month.month, 1)).getUTCDay() + 6) % 7;
  const cells = Array.from({ length: Math.ceil((days + offset) / 7) * 7 }, (_, index) => index - offset + 1);

  return (
    <section aria-labelledby="calendar-title" className="py-16 sm:py-20 bg-muted/40">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <SectionHeading id="calendar-title" title="Nuestro calendario" subtitle="Consulta las próximas capacitaciones y actividades." className="mb-10" />
        <div className="flex flex-col gap-6 sm:gap-8">
          <div className="w-full rounded-2xl bg-card border border-border p-4 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <h3 aria-live="polite" className="text-xl font-semibold capitalize">{monthLabel(month.year, month.month)}</h3>
              <div className="flex gap-2"><button type="button" onClick={() => { setMonth({ year: Number(today.slice(0, 4)), month: Number(today.slice(5, 7)) - 1 }); setSelected(today); }} className="border border-border rounded-lg px-3 py-2 text-sm font-semibold hover:bg-muted">Hoy</button><button type="button" onClick={() => changeMonth(-1)} aria-label="Mes anterior" className="border border-border rounded-lg p-2 hover:bg-muted"><ChevronLeft className="size-5" /></button><button type="button" onClick={() => changeMonth(1)} aria-label="Mes siguiente" className="border border-border rounded-lg p-2 hover:bg-muted"><ChevronRight className="size-5" /></button></div>
            </div>
            <table className="w-full table-fixed border-separate border-spacing-1"><caption className="sr-only">Calendario de {monthLabel(month.year, month.month)}</caption><thead><tr>{["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map((day) => <th key={day} scope="col" className="text-xs sm:text-sm text-muted-foreground font-medium pb-3">{day}</th>)}</tr></thead><tbody>{Array.from({ length: cells.length / 7 }, (_, row) => <tr key={row}>{cells.slice(row * 7, row * 7 + 7).map((day, index) => {
              if (day < 1 || day > days) return <td key={`empty-${index}`} />;
              const key = dateKey(month.year, month.month, day);
              const dayEvents = monthEvents.filter((event) => event.date === key);
              const count = dayEvents.length;
              return <td key={key}><button type="button" onClick={() => setSelected(selected === key ? null : key)} aria-pressed={selected === key} aria-current={key === today ? "date" : undefined} aria-label={`${dateLabel(key)}${count ? `, ${count} ${count === 1 ? "evento" : "eventos"}` : ", sin eventos"}`} className={`flex w-full min-h-14 sm:min-h-24 lg:min-h-28 flex-col items-center sm:items-start justify-start gap-1 rounded-xl border border-border/50 p-2 sm:p-3 text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${selected === key ? "bg-primary text-primary-foreground" : key === today ? "bg-secondary text-secondary-foreground font-bold" : "hover:bg-muted"}`}><span>{day}</span><span className={`h-1.5 w-1.5 rounded-full ${count ? selected === key ? "bg-white" : "bg-primary" : "bg-transparent"}`} aria-hidden="true" /><span className="hidden sm:block w-full min-w-0 text-left text-xs leading-relaxed">{dayEvents.slice(0, 1).map((event) => <span key={event.id} className="block truncate">{event.title}</span>)}{count > 1 && <span className="block opacity-75">+{count - 1} evento</span>}</span></button></td>;
            })}</tr>)}</tbody></table>
            <p className="mt-5 flex gap-2 items-center text-sm text-muted-foreground"><span className="size-2 rounded-full bg-primary" aria-hidden="true" />Fecha con eventos</p>
          </div>
          <div className="w-full rounded-2xl border border-border bg-card p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-6"><h3 className="text-xl font-semibold">{selected ? dateLabel(selected) : "Eventos del mes"}</h3>{selected && <button type="button" onClick={() => setSelected(null)} className="text-sm font-semibold text-primary underline underline-offset-4">Ver todo el mes</button>}</div>
            <div aria-live="polite" aria-atomic="true" className="sr-only">{shownEvents.length} eventos {selected ? `para ${dateLabel(selected)}` : `en ${monthLabel(month.year, month.month)}`}</div>
            <div className="space-y-4">{shownEvents.length ? shownEvents.map((event) => <details key={event.id} className="border border-border rounded-xl p-5"><summary className="cursor-pointer"><span className="text-xs font-semibold text-primary block mb-2">{event.category} · {dateLabel(event.date)}</span><span className="font-semibold">{event.title}</span></summary><div className="mt-4 text-sm text-muted-foreground space-y-3"><p className="leading-relaxed">{event.description}</p><p className="flex items-center gap-2"><Clock aria-hidden="true" className="size-4" />{event.time} · {event.duration} · Hora de Colombia</p><p className="flex items-center gap-2"><MapPin aria-hidden="true" className="size-4" />{event.location}</p></div></details>) : <p className="py-8 text-muted-foreground leading-relaxed">{selected ? "No hay eventos programados para esta fecha. Selecciona otra fecha o consulta todo el mes." : "No hay eventos programados para este mes. Puedes explorar otros meses."}</p>}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
