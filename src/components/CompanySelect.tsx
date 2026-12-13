import { oasisCompanies } from "@/lib/oasis";
import { useId } from "react";

export function CompanySelect({ value, onChange }: { value: string; onChange: (companyId: string) => void }) {
  const id = useId();
  return (
    <div className="max-w-sm">
      <label htmlFor={id} className="block text-sm font-semibold">Selecciona tu empresa</label>
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 block h-12 w-full rounded-lg border border-input bg-background px-4 text-base text-foreground outline-none transition-colors focus:border-primary focus-visible:ring-2 focus-visible:ring-ring/20">
        <option value="" disabled>Elige una empresa</option>
        {oasisCompanies.map((company) => (
          <option key={company.id} value={company.id}>{company.name}</option>
        ))}
      </select>
    </div>
  );
}
