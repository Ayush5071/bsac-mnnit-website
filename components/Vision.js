import { manifesto, values } from "@/lib/content";

function Strike({ delay }) {
  return (
    <svg aria-hidden viewBox="0 0 400 24" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-1 left-0 h-4 w-full overflow-visible">
      <path
        d="M4 14C110 6 270 6 396 12"
        pathLength="1"
        className="pen"
        style={{ "--d": `${delay}ms` }}
        fill="none"
        stroke="var(--color-marker)"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}

// The club's vision on the ink board: the mindset, written large.
export default function Vision() {
  return (
    <section id="vision" className="board relative border-b-2 border-ink">
      <div className="mx-auto max-w-[1320px] px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
        <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <h2 className="display text-[clamp(2.4rem,5vw,4.6rem)] text-chalk lg:col-span-10">
            To build students who are ready to think, lead, and create.
          </h2>
        </div>

        <p className="mt-20 font-hand text-[1.5rem] text-marker">More than developing skills, a mindset:</p>
        <ul className="mt-6 border-t border-chalk/20" data-ink>
          {manifesto.map((line, i) => {
            const [verb, ...rest] = line.split(" ");
            return (
              <li key={line} className="border-b border-chalk/20 py-5 md:py-6">
                <p className="display text-[clamp(3rem,8.5vw,6rem)] text-chalk">
                  <span className="relative inline-block">
                    {verb}
                    <Strike delay={150 + i * 220} />
                  </span>{" "}
                  <span className="text-chalk-2">{rest.join(" ")}</span>
                </p>
              </li>
            );
          })}
        </ul>

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-12">
            <p className="font-display text-xl font-extrabold tracking-tight text-chalk">We seek to foster</p>
            <ul className="mt-5 flex flex-wrap gap-x-2 gap-y-3">
              {values.map((v) => (
                <li key={v} className="rounded-full border border-chalk/35 px-4 py-2 text-[0.98rem] font-semibold text-chalk">
                  {v}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-20 max-w-[30ch] font-display text-[clamp(1.6rem,2.8vw,2.4rem)] font-extrabold leading-[1.15] tracking-[-0.02em] text-chalk">
          Excellence is not a destination. It is a <span className="text-marker">habit.</span>
        </p>
      </div>
    </section>
  );
}
