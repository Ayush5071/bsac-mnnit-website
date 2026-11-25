import { ChevronDown } from "../Icons";

// The enterprise schema every ROW and ORDER scenario problem is written against.
export default function SchemaReference({ schema }) {
  return (
    <details className="group mt-16 rounded-xl border-2 border-ink bg-paper open:shadow-[0_18px_40px_-28px_rgb(17_17_17/0.5)]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 sm:px-6 [&::-webkit-details-marker]:hidden">
        <span>
          <span className="block font-cond text-[13px] font-bold uppercase tracking-[0.2em] text-marker-deep">Reference</span>
          <span className="block font-display text-[clamp(1.4rem,2.6vw,2rem)] font-black tracking-[-0.025em]">
            Enterprise database schema
          </span>
          <span className="mt-1 block text-[0.98rem] text-ink-2">Keep this open while you solve Part II.</span>
        </span>
        <ChevronDown className="h-6 w-6 shrink-0 transition-transform duration-300 group-open:rotate-180" />
      </summary>
      <div className="grid gap-5 border-t-2 border-ink px-5 py-6 sm:px-6 md:grid-cols-2 xl:grid-cols-3">
        {schema.tables.map((t) => (
          <div key={t.name} className="overflow-hidden rounded-lg border-2 border-ink">
            <div className="flex items-baseline justify-between gap-3 bg-ink px-4 py-2.5 text-chalk">
              <span className="font-mono text-[0.98rem] font-semibold">{t.name}</span>
              <span className="font-cond text-[12px] font-bold uppercase tracking-[0.14em] text-chalk-2">{t.note}</span>
            </div>
            <table className="w-full text-left text-[0.88rem]">
              <tbody className="divide-y divide-rule">
                {t.cols.map(([col, type, desc]) => (
                  <tr key={col} className="align-top">
                    <td className="px-4 py-2 font-mono font-semibold text-ink">{col}</td>
                    <td className="px-2 py-2 font-cond text-[13px] font-bold uppercase tracking-[0.06em] whitespace-nowrap text-marker-deep">{type}</td>
                    <td className="px-4 py-2 text-ink-2">{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
        <p className="text-[0.95rem] leading-relaxed text-ink-2 md:col-span-2 xl:col-span-3">{schema.aux}</p>
      </div>
    </details>
  );
}
