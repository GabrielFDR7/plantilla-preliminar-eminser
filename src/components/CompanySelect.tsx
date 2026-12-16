import { oasisCompanies } from "@/lib/oasis";
import { Check } from "lucide-react";
import { useId } from "react";

export function CompanySelect({ value, onChange }: { value: string; onChange: (companyId: string) => void }) {
  const id = useId();
  return (
    <fieldset className="min-w-0 w-full max-w-sm">
      <legend className="w-full text-center text-sm font-semibold">Selecciona tu empresa</legend>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {oasisCompanies.map((company) => (
          <label key={company.id} htmlFor={`${id}-${company.id}`} className="min-w-0 cursor-pointer">
            <input
              id={`${id}-${company.id}`}
              name={id}
              type="radio"
              value={company.id}
              checked={value === company.id}
              onChange={(event) => onChange(event.target.value)}
              className="peer sr-only"
            />
            <span className="flex min-h-14 items-center justify-center gap-2 rounded-full border border-input bg-background px-3 py-2 text-center text-sm font-semibold leading-tight text-foreground transition-colors motion-reduce:transition-none hover:border-brand/50 hover:bg-secondary peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background">
              <span aria-hidden="true" className="flex size-4 shrink-0 items-center justify-center rounded-full border border-current/50">
                {value === company.id && <Check className="size-3" strokeWidth={3} />}
              </span>
              <span>{company.id === "903" ? "Unión Temporal (UT)" : company.name}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
