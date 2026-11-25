// "Four Paths. One Destination." — the comparison page of The Data Playbook.
const ROWS = [
  ["objective", "Core objective"],
  ["roles", "Target roles"],
  ["stack", "Tech stack"],
  ["math", "Math rigor"],
  ["oa", "OA / interview focus"],
];

export default function PlaybookCompare({ compare }) {
  return (
    <div className="mt-16 border-t-2 border-ink pt-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="display text-[clamp(2rem,4.4vw,3.6rem)]">Four paths. One destination.</h2>
        <p className="font-hand text-[1.3rem] text-marker-deep">pick a track, or walk all four</p>
      </div>

      <ul className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {compare.map((c, i) => (
          <li key={c.track} className="flex flex-col rounded-xl border-2 border-ink bg-paper">
            <a
              href={`#sec-${c.section}`}
              className="group flex items-center justify-between gap-3 rounded-t-[10px] bg-ink px-5 py-4 text-chalk no-underline transition-colors hover:bg-marker hover:text-ink"
            >
              <span>
                <span className="block font-cond text-[12px] font-bold uppercase tracking-[0.2em] opacity-70">
                  Track {String(i + 1).padStart(2, "0")}
                </span>
                <span className="block font-display text-[1.45rem] font-black leading-tight tracking-[-0.025em]">{c.track}</span>
              </span>
              <span aria-hidden className="text-2xl transition-transform group-hover:translate-x-1">→</span>
            </a>
            <dl className="flex-1 divide-y divide-rule px-5">
              {ROWS.map(([k, label]) => (
                <div key={k} className="py-3">
                  <dt className="font-cond text-[12px] font-bold uppercase tracking-[0.16em] text-ink-3">{label}</dt>
                  <dd className="mt-0.5 text-[0.95rem] leading-snug text-ink">{c[k]}</dd>
                </div>
              ))}
            </dl>
            <div className="grid grid-cols-2 border-t-2 border-ink">
              <div className="border-r border-rule px-5 py-3">
                <p className="font-cond text-[12px] font-bold uppercase tracking-[0.16em] text-ink-3">Tier 1</p>
                <p className="tnum font-display text-[1.15rem] font-black tracking-tight">{c.tier1}</p>
              </div>
              <div className="px-5 py-3">
                <p className="font-cond text-[12px] font-bold uppercase tracking-[0.16em] text-ink-3">Tier 2</p>
                <p className="tnum font-display text-[1.15rem] font-black tracking-tight">{c.tier2}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[0.9rem] text-ink-3">Placement benchmarks as listed in the playbook.</p>
    </div>
  );
}
