"use client";

import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUp, ChevronDown, Close, Download, Flag, ListIcon, Reset, Search, Upload } from "../Icons";
import { GuideItem, LeetCodeItem, PlaybookItem, ProblemItem, QuestionItem } from "./Items";
import { useProgress } from "./progress";

/* Filters that make sense for each roadmap. */
const TIERS = {
  playbook: {
    label: "Priority",
    options: [
      ["all", "All priorities"],
      ["must", "Must learn"],
      ["important", "Important"],
    ],
    test: (it, v) => it.pr === v,
  },
  questions: {
    label: "Priority",
    options: [
      ["all", "All priorities"],
      ["3", "★★★ High"],
      ["2", "★★ Medium"],
      ["1", "★ Lower"],
    ],
    test: (it, v) => String(it.pr) === v,
  },
  practice: {
    label: "Type",
    options: [
      ["all", "Everything"],
      ["leetcode", "LeetCode only"],
      ["easy", "LeetCode · Easy"],
      ["medium", "LeetCode · Medium"],
      ["hard", "LeetCode · Hard"],
      ["scenario", "Scenario problems"],
    ],
    test: (it, v) => (v === "leetcode" ? !!it.lc : v === "scenario" ? !it.lc : it.d === v),
  },
  guide: {
    label: "Type",
    options: [
      ["all", "Lessons & questions"],
      ["read", "Lessons only"],
      ["q", "Questions only"],
    ],
    test: (it, v) => it.kind === v,
  },
};

const MENU_ITEM =
  "flex w-full items-center gap-3 border-b border-rule px-4 py-3 text-left text-[0.95rem] font-semibold text-ink hover:bg-marker/15";

const STATUS = [
  ["all", "All"],
  ["todo", "To do"],
  ["done", "Done"],
  ["saved", "Saved"],
];

function haystack(it) {
  return [it.id, it.title, it.cat, it.task, it.desc, it.lc && `#${it.lc}`, it.n && `q${it.n}`]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function Bar({ value, className = "", dark = false }) {
  return (
    <span
      className={`relative block h-2 overflow-hidden rounded-full ${dark ? "bg-chalk/15" : "bg-ink/10"} ${className}`}
      role="presentation"
    >
      <span
        className="absolute inset-y-0 left-0 rounded-full bg-marker transition-[width] duration-500 ease-[var(--ease-out-expo)]"
        style={{ width: `${Math.round(value * 100)}%` }}
      />
    </span>
  );
}

function Ring({ value, size = 44 }) {
  const r = 18;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 44 44" width={size} height={size} className="shrink-0 -rotate-90" aria-hidden>
      <circle cx="22" cy="22" r={r} fill="none" stroke="rgb(17 17 17 / 0.1)" strokeWidth="5" />
      <circle
        cx="22"
        cy="22"
        r={r}
        fill="none"
        stroke="var(--color-marker)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - value)}
        style={{ transition: "stroke-dashoffset 600ms var(--ease-out-expo)" }}
      />
    </svg>
  );
}

const pct = (d, t) => (t ? d / t : 0);

export default function RoadmapView({ slug, name, kind, data, reader }) {
  const progress = useProgress(slug);
  const { done, saved, toggleDone, toggleSaved, setManyDone } = progress;

  const [query, setQuery] = useState("");
  const q = useDeferredValue(query.trim().toLowerCase());
  const [status, setStatus] = useState("all");
  const [tier, setTier] = useState("all");
  const [collapsed, setCollapsed] = useState({});
  const [drawer, setDrawer] = useState(false);
  const [menu, setMenu] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [active, setActive] = useState(data.sections[0]?.groups[0]?.id);
  const [showTop, setShowTop] = useState(false);
  const [toast, setToast] = useState(null);
  const searchRef = useRef(null);
  const menuRef = useRef(null);

  const tierDef = TIERS[kind];
  const filtering = q !== "" || status !== "all" || tier !== "all";

  // Pre-compute search strings once.
  const hay = useMemo(() => {
    const m = new Map();
    for (const s of data.sections) for (const g of s.groups) for (const it of g.items) m.set(it.id, haystack(it));
    return m;
  }, [data]);

  const allIds = useMemo(() => data.sections.flatMap((s) => s.groups.flatMap((g) => g.items.map((i) => i.id))), [data]);
  const total = allIds.length;
  const doneCount = useMemo(() => allIds.reduce((n, id) => n + (done[id] ? 1 : 0), 0), [allIds, done]);
  const savedCount = useMemo(() => allIds.reduce((n, id) => n + (saved[id] ? 1 : 0), 0), [allIds, saved]);

  const match = useCallback(
    (it) => {
      if (status === "todo" && done[it.id]) return false;
      if (status === "done" && !done[it.id]) return false;
      if (status === "saved" && !saved[it.id]) return false;
      if (tier !== "all" && !tierDef.test(it, tier)) return false;
      if (q && !hay.get(it.id).includes(q)) return false;
      return true;
    },
    [status, tier, q, done, saved, hay, tierDef]
  );

  // Sections with per-group visible items and counts.
  const view = useMemo(
    () =>
      data.sections.map((s) => {
        let sd = 0;
        let st = 0;
        const groups = s.groups.map((g) => {
          const gd = g.items.reduce((n, it) => n + (done[it.id] ? 1 : 0), 0);
          sd += gd;
          st += g.items.length;
          return { ...g, visible: filtering ? g.items.filter(match) : g.items, gd, gt: g.items.length };
        });
        return { ...s, groups, sd, st, visibleCount: groups.reduce((n, g) => n + g.visible.length, 0) };
      }),
    [data, done, match, filtering]
  );
  const visibleTotal = view.reduce((n, s) => n + s.visibleCount, 0);

  /* ---------- scrollspy ---------- */
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setShowTop(window.scrollY > 900);
        const heads = document.querySelectorAll("[data-spy]");
        const line = 215;
        let current = heads[0]?.getAttribute("data-spy");
        for (const h of heads) {
          if (h.getBoundingClientRect().top <= line) current = h.getAttribute("data-spy");
          else break;
        }
        if (current) setActive(current);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  /* ---------- keyboard + outside click ---------- */
  useEffect(() => {
    const onKey = (e) => {
      const tag = document.activeElement?.tagName;
      if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
        e.preventDefault();
        searchRef.current?.focus();
      }
      if (e.key === "Escape") {
        setDrawer(false);
        setMenu(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!menu) return;
    const onDown = (e) => !menuRef.current?.contains(e.target) && setMenu(false);
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [menu]);

  useEffect(() => {
    if (!drawer) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [drawer]);

  const flash = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const goTo = useCallback((elId, groupId) => {
    if (groupId) setCollapsed((c) => (c[groupId] ? { ...c, [groupId]: false } : c));
    setDrawer(false);
    requestAnimationFrame(() => {
      const el = document.getElementById(elId);
      if (!el) return;
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      if (elId.startsWith("it-")) {
        el.classList.remove("is-flash");
        void el.offsetWidth;
        el.classList.add("is-flash");
      }
    });
  }, []);

  const continueLearning = () => {
    for (const s of data.sections)
      for (const g of s.groups)
        for (const it of g.items)
          if (!done[it.id]) {
            setQuery("");
            setStatus("all");
            setTier("all");
            goTo(`it-${it.id}`, g.id);
            return;
          }
    flash("Everything here is done. Brilliant work!");
  };

  const exportProgress = () => {
    const blob = new Blob([JSON.stringify({ roadmap: slug, exported: new Date().toISOString(), done, saved }, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bsac-${slug}-progress.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMenu(false);
  };

  const importProgress = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    setMenu(false);
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (parsed.roadmap && parsed.roadmap !== slug) throw new Error("other roadmap");
      const known = new Set(allIds);
      const pick = (o) => Object.fromEntries(Object.entries(o || {}).filter(([k]) => known.has(k)));
      progress.replace({ done: { ...done, ...pick(parsed.done) }, saved: { ...saved, ...pick(parsed.saved) } });
      flash("Progress imported.");
    } catch {
      flash("That file isn't progress for this roadmap.");
    }
  };

  const resetProgress = () => {
    setMenu(false);
    if (window.confirm(`Clear all saved progress for ${name}? This can't be undone.`)) {
      progress.reset();
      flash("Progress cleared.");
    }
  };

  const setAllCollapsed = (value) => {
    setCollapsed(Object.fromEntries(data.sections.flatMap((s) => s.groups.map((g) => [g.id, value]))));
    setMenu(false);
  };

  const clearFilters = () => {
    setQuery("");
    setStatus("all");
    setTier("all");
  };

  const activeSection = view.find((s) => s.groups.some((g) => g.id === active))?.id ?? view[0]?.id;

  const renderItem = (it) => {
    const common = {
      item: it,
      done: !!done[it.id],
      saved: !!saved[it.id],
      onToggle: toggleDone,
      onSave: toggleSaved,
    };
    if (kind === "playbook") return <PlaybookItem key={it.id} {...common} />;
    if (kind === "questions") return <QuestionItem key={it.id} {...common} files={data.files} />;
    if (kind === "guide") return <GuideItem key={it.id} {...common} reader={reader} />;
    return it.lc ? <LeetCodeItem key={it.id} {...common} /> : <ProblemItem key={it.id} {...common} />;
  };

  /* ---------- the index (sidebar + mobile drawer) ---------- */
  const Index = (
    <nav aria-label={`${name} index`} className="text-ink">
      <ol className="grid grid-cols-1 gap-1">
        {view.map((s, si) => {
          const open = s.id === activeSection || view.length <= 1;
          return (
            <li key={s.id} className="min-w-0">
              <a
                href={`#sec-${s.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  goTo(`sec-${s.id}`);
                }}
                className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 no-underline transition-colors ${
                  open ? "bg-ink text-chalk" : "text-ink hover:bg-paper-2"
                }`}
              >
                <span className={`tnum font-cond text-[13px] font-bold ${open ? "text-marker" : "text-ink-3"}`}>
                  {String(si + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`block font-cond text-[11.5px] font-bold uppercase tracking-[0.16em] ${open ? "text-chalk-2" : "text-ink-3"}`}>
                    {s.label}
                  </span>
                  <span className="block truncate font-display text-[0.98rem] font-extrabold leading-tight tracking-[-0.01em]">
                    {s.title}
                  </span>
                  <Bar value={pct(s.sd, s.st)} dark={open} className="mt-1.5 !h-1.5" />
                </span>
                <span className={`tnum shrink-0 font-cond text-[13px] font-bold ${open ? "text-chalk" : "text-ink-2"}`}>
                  {s.sd}/{s.st}
                </span>
              </a>
              {open && (
                <ol className="mb-2 ml-[22px] mt-1 border-l-2 border-ink/15 pl-2">
                  {s.groups.map((g) => {
                    const isActive = g.id === active;
                    const complete = g.gt > 0 && g.gd === g.gt;
                    return (
                      <li key={g.id}>
                        <a
                          href={`#grp-${g.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            goTo(`grp-${g.id}`, g.id);
                          }}
                          aria-current={isActive ? "location" : undefined}
                          className={`relative flex items-start gap-2 rounded-md px-2.5 py-1.5 text-[0.9rem] leading-snug no-underline transition-colors ${
                            isActive ? "bg-marker/20 font-semibold text-ink" : "text-ink-2 hover:bg-paper-2 hover:text-ink"
                          } ${filtering && g.visible.length === 0 ? "opacity-40" : ""}`}
                        >
                          {isActive && <span aria-hidden className="absolute -left-[11px] top-1.5 bottom-1.5 w-[3px] rounded-full bg-marker" />}
                          <span className="min-w-0 flex-1">{g.label ? <span className="text-ink-3">{g.label} · </span> : null}{g.title}</span>
                          <span className={`tnum shrink-0 font-cond text-[12.5px] font-bold ${complete ? "text-marker-deep" : "text-ink-3"}`}>
                            {complete ? "✓" : `${g.gd}/${g.gt}`}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ol>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );

  return (
    <div className="relative">
      {/* ---------- sticky toolbar ---------- */}
      <div className="sticky top-[var(--header-h)] z-30 border-y-2 border-ink bg-paper/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3 sm:px-6 lg:flex-nowrap lg:px-10">
          <div className="flex min-w-0 flex-1 items-center gap-3 lg:max-w-[300px]">
            <Ring value={pct(doneCount, total)} size={40} />
            <div className="min-w-0 flex-1">
              <p className="hidden font-cond text-[12px] font-bold uppercase tracking-[0.16em] text-ink-3 sm:block">Your progress</p>
              <p className="tnum whitespace-nowrap font-display text-[1.05rem] font-extrabold leading-tight tracking-tight" aria-live="polite">
                {doneCount} <span className="text-ink-3">/ {total}</span>{" "}
                <span className="text-marker-deep">· {Math.round(pct(doneCount, total) * 100)}%</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 lg:order-last">
            <button
              type="button"
              onClick={continueLearning}
              aria-label={doneCount ? "Continue where you left off" : "Start from the first item"}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-3.5 sm:px-4 font-cond text-[14px] font-bold uppercase tracking-[0.12em] text-chalk transition-colors hover:bg-marker hover:text-ink"
            >
              <Flag className="h-4 w-4" />
              <span className="hidden sm:inline">{doneCount ? "Continue" : "Start"}</span>
            </button>
            <button
              type="button"
              onClick={() => setDrawer(true)}
              aria-label="Open the index"
              className="inline-flex h-10 items-center gap-2 rounded-full border-2 border-ink px-3.5 font-cond text-[14px] font-bold uppercase tracking-[0.12em] lg:hidden"
              aria-haspopup="dialog"
            >
              <ListIcon className="h-4 w-4" />
              <span className="hidden sm:inline">Index</span>
            </button>
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setMenu((v) => !v)}
                aria-expanded={menu}
                aria-haspopup="menu"
                aria-label="More options"
                className="inline-flex h-10 items-center gap-1.5 rounded-full border-2 border-ink px-3 font-cond text-[14px] font-bold uppercase tracking-[0.12em] transition-colors hover:bg-paper-2"
              >
                <span className="hidden sm:inline">More</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${menu ? "rotate-180" : ""}`} />
              </button>
              {menu && (
                <div
                  role="menu"
                  className="appear-now absolute right-0 top-[calc(100%+8px)] z-40 w-64 overflow-hidden rounded-xl border-2 border-ink bg-paper shadow-[0_18px_40px_-18px_rgb(17_17_17/0.5)]"
                >
                  {[
                    ["Expand every section", ChevronDown, () => setAllCollapsed(false)],
                    ["Collapse every section", ArrowUp, () => setAllCollapsed(true)],
                    ["Export progress (.json)", Download, exportProgress],
                  ].map(([label, Icon, fn]) => (
                    <button key={label} type="button" role="menuitem" onClick={fn} className={MENU_ITEM}>
                      <Icon className="h-4 w-4 shrink-0" />
                      {label}
                    </button>
                  ))}
                  <label
                    role="menuitem"
                    tabIndex={0}
                    htmlFor={`import-${slug}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        document.getElementById(`import-${slug}`)?.click();
                      }
                    }}
                    className={`${MENU_ITEM} cursor-pointer`}
                  >
                    <Upload className="h-4 w-4 shrink-0" />
                    Import progress
                  </label>
                  <button type="button" role="menuitem" onClick={resetProgress} className={`${MENU_ITEM} !text-marker-deep`}>
                    <Reset className="h-4 w-4 shrink-0" />
                    Reset progress
                  </button>
                  <p className="bg-paper-2 px-4 py-2.5 text-[0.8rem] leading-snug text-ink-2">
                    Progress saves automatically in this browser. Export it to move devices.
                  </p>
                </div>
              )}
              <input id={`import-${slug}`} type="file" accept="application/json,.json" className="hidden" onChange={importProgress} />
            </div>
          </div>

          <div className="flex w-full flex-wrap items-center gap-2 lg:w-auto lg:flex-1 lg:flex-nowrap">
            <label className="relative flex min-w-0 flex-1 items-center">
              <span className="sr-only">Search {name}</span>
              <Search className="pointer-events-none absolute left-3 h-4 w-4 text-ink-3" />
              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${total} ${kind === "questions" ? "questions" : "items"}…`}
                className="h-10 w-full min-w-[120px] rounded-full border-2 border-ink bg-paper pl-9 pr-10 text-[0.95rem] text-ink placeholder:text-ink-3 focus:bg-white focus:outline-none"
              />
              {query ? (
                <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-2 rounded-full p-1 text-ink-3 hover:text-ink">
                  <Close className="h-4 w-4" />
                </button>
              ) : (
                <kbd className="pointer-events-none absolute right-3 hidden rounded border border-rule px-1.5 font-mono text-[11px] text-ink-3 sm:block">/</kbd>
              )}
            </label>
            <button
              type="button"
              onClick={() => setFiltersOpen((v) => !v)}
              aria-expanded={filtersOpen}
              className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border-2 border-ink px-3.5 font-cond text-[14px] font-bold uppercase tracking-[0.1em] lg:hidden ${
                filtersOpen || status !== "all" || tier !== "all" ? "bg-ink text-chalk" : "text-ink"
              }`}
            >
              Filters
              {(status !== "all") + (tier !== "all") > 0 && (
                <span className="tnum text-marker">{(status !== "all") + (tier !== "all")}</span>
              )}
            </button>
            <div className={`${filtersOpen ? "flex" : "hidden"} w-full flex-wrap items-center gap-2 lg:flex lg:w-auto lg:flex-nowrap`}>
            <div role="radiogroup" aria-label="Show" className="flex shrink-0 rounded-full border-2 border-ink p-0.5">
              {STATUS.map(([v, label]) => (
                <button
                  key={v}
                  type="button"
                  role="radio"
                  aria-checked={status === v}
                  onClick={() => setStatus(v)}
                  className={`rounded-full px-2.5 py-1 font-cond text-[13px] font-bold uppercase tracking-[0.08em] transition-colors sm:px-3 ${
                    status === v ? "bg-ink text-chalk" : "text-ink hover:bg-paper-2"
                  }`}
                >
                  {label}
                  {v === "saved" && savedCount > 0 && <span className="tnum ml-1 text-marker">{savedCount}</span>}
                </button>
              ))}
            </div>
            <label className="relative shrink-0">
              <span className="sr-only">{tierDef.label}</span>
              <select
                value={tier}
                onChange={(e) => setTier(e.target.value)}
                className="h-10 appearance-none rounded-full border-2 border-ink bg-paper pl-3.5 pr-9 font-cond text-[14px] font-bold uppercase tracking-[0.08em] text-ink focus:outline-none"
              >
                {tierDef.options.map(([v, label]) => (
                  <option key={v} value={v}>
                    {label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2" />
            </label>
            </div>
          </div>
        </div>
        <Bar value={pct(doneCount, total)} className="!h-[3px] !rounded-none" />
      </div>

      {/* ---------- body ---------- */}
      <div className="mx-auto grid max-w-[1320px] gap-10 px-4 pb-24 pt-10 sm:px-6 lg:grid-cols-[300px_minmax(0,1fr)] lg:px-10 xl:grid-cols-[320px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <div className="sticky top-[calc(var(--header-h)+96px)] max-h-[calc(100vh-var(--header-h)-120px)] overflow-y-auto overscroll-contain pb-6 pr-2">
            <p className="mb-3 px-3 font-cond text-[13px] font-bold uppercase tracking-[0.2em] text-ink-3">Index</p>
            {Index}
          </div>
        </aside>

        <div className="min-w-0">
          {filtering && (
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-dashed border-ink/40 px-4 py-3">
              <p className="text-[0.98rem] text-ink-2">
                Showing <strong className="tnum text-ink">{visibleTotal}</strong> of {total}
                {q && (
                  <>
                    {" "}
                    for “<span className="font-semibold text-ink">{query.trim()}</span>”
                  </>
                )}
              </p>
              <button type="button" onClick={clearFilters} className="mark-hover font-cond text-[14px] font-bold uppercase tracking-[0.12em] text-ink">
                Clear filters
              </button>
            </div>
          )}

          {filtering && visibleTotal === 0 && (
            <div className="py-20 text-center">
              <p className="display text-[clamp(2rem,4vw,3rem)]">Nothing matches.</p>
              <p className="mt-3 font-hand text-[1.3rem] text-marker-deep">Try another word, or clear the filters.</p>
            </div>
          )}

          {view.map((s, si) => {
            if (filtering && s.visibleCount === 0) return null;
            const prev = view[si - 1];
            const next = view[si + 1];
            return (
              <section key={s.id} id={`sec-${s.id}`} data-spy={s.groups[0]?.id} className="roadmap-anchor mb-16 last:mb-0" aria-labelledby={`sec-${s.id}-title`}>
                <header className="border-b-2 border-ink pb-6">
                  <div className="flex items-start justify-between gap-6">
                    <div className="min-w-0">
                      <p className="font-cond text-[14px] font-bold uppercase tracking-[0.2em] text-marker-deep">{s.label}</p>
                      <h2 id={`sec-${s.id}-title`} className="display mt-2 text-[clamp(2rem,4.2vw,3.4rem)]">
                        {s.title}
                      </h2>
                      {s.blurb && <p className="mt-4 max-w-[62ch] text-[1.03rem] leading-relaxed text-ink-2">{s.blurb}</p>}
                    </div>
                    <div className="hidden shrink-0 flex-col items-end gap-1 sm:flex">
                      <Ring value={pct(s.sd, s.st)} size={56} />
                      <span className="tnum font-cond text-[14px] font-bold text-ink-2">
                        {s.sd}/{s.st}
                      </span>
                    </div>
                  </div>
                </header>

                {s.groups.map((g) => {
                  if (filtering && g.visible.length === 0) return null;
                  const isCollapsed = !filtering && collapsed[g.id];
                  const complete = g.gt > 0 && g.gd === g.gt;
                  return (
                    <div key={g.id} id={`grp-${g.id}`} data-spy={g.id} className="roadmap-anchor border-b border-ink/25">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 py-5">
                        <button
                          type="button"
                          onClick={() => setCollapsed((c) => ({ ...c, [g.id]: !isCollapsed }))}
                          aria-expanded={!isCollapsed}
                          aria-controls={`list-${g.id}`}
                          className="group flex min-w-0 flex-1 basis-full items-center gap-3 text-left sm:basis-0"
                        >
                          <ChevronDown
                            className={`h-5 w-5 shrink-0 transition-transform duration-300 ${isCollapsed ? "-rotate-90" : ""}`}
                          />
                          <span className="min-w-0">
                            {(g.label || g.range) && (
                              <span className="block font-cond text-[13px] font-bold uppercase tracking-[0.18em] text-ink-3">
                                {[g.label, g.range].filter(Boolean).join(" · ")}
                              </span>
                            )}
                            <span className="block font-display text-[clamp(1.25rem,2.2vw,1.6rem)] font-black leading-tight tracking-[-0.025em] group-hover:text-marker-deep">
                              {g.title}
                            </span>
                          </span>
                        </button>
                        <div className="flex items-center gap-3 pl-8 sm:pl-0">
                          {complete && (
                            <span className="-rotate-3 font-hand text-[1.2rem] text-marker-deep" aria-hidden>
                              done!
                            </span>
                          )}
                          <span className="tnum font-cond text-[15px] font-bold text-ink-2">
                            {g.gd}/{g.gt}
                          </span>
                          <Bar value={pct(g.gd, g.gt)} className="w-20 sm:w-28" />
                          <button
                            type="button"
                            onClick={() => setManyDone(g.items.map((i) => i.id), !complete)}
                            className="rounded-full px-2 py-1 font-cond text-[12.5px] font-bold uppercase tracking-[0.1em] text-ink-3 transition-colors hover:bg-paper-2 hover:text-ink"
                          >
                            {complete ? "Undo all" : "Mark all"}
                          </button>
                        </div>
                        {g.blurb && !isCollapsed && (
                          <p className="basis-full pl-8 text-[0.98rem] leading-relaxed text-ink-2">{g.blurb}</p>
                        )}
                        {g.page && !isCollapsed && kind === "guide" && (
                          <p className="basis-full pl-8 font-hand text-[1.1rem] text-marker-deep">starts on page {g.page} of the guide</p>
                        )}
                      </div>
                      {!isCollapsed && (
                        <ul id={`list-${g.id}`} className="mb-6 rounded-xl border-2 border-ink bg-paper/80">
                          {g.visible.map(renderItem)}
                        </ul>
                      )}
                    </div>
                  );
                })}

                {!filtering && (prev || next) && (
                  <nav aria-label="Sections" className="mt-8 grid gap-3 sm:grid-cols-2">
                    {prev ? (
                      <a
                        href={`#sec-${prev.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          goTo(`sec-${prev.id}`);
                        }}
                        className="group flex items-center gap-3 rounded-xl border-2 border-ink px-4 py-3 text-ink no-underline transition-colors hover:bg-paper-2"
                      >
                        <ArrowLeft className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-x-0.5" />
                        <span className="min-w-0">
                          <span className="block font-cond text-[12px] font-bold uppercase tracking-[0.16em] text-ink-3">Previous · {prev.label}</span>
                          <span className="block truncate font-display font-extrabold tracking-tight">{prev.title}</span>
                        </span>
                      </a>
                    ) : (
                      <span className="hidden sm:block" />
                    )}
                    {next && (
                      <a
                        href={`#sec-${next.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          goTo(`sec-${next.id}`);
                        }}
                        className="group flex items-center justify-end gap-3 rounded-xl bg-ink px-4 py-3 text-right text-chalk no-underline transition-colors hover:bg-marker hover:text-ink"
                      >
                        <span className="min-w-0">
                          <span className="block font-cond text-[12px] font-bold uppercase tracking-[0.16em] opacity-70">Next · {next.label}</span>
                          <span className="block truncate font-display font-extrabold tracking-tight">{next.title}</span>
                        </span>
                        <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5" />
                      </a>
                    )}
                  </nav>
                )}
              </section>
            );
          })}
        </div>
      </div>

      {/* ---------- mobile index drawer ---------- */}
      {drawer && (
        <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label={`${name} index`}>
          <button type="button" aria-label="Close index" onClick={() => setDrawer(false)} className="absolute inset-0 bg-ink/45 backdrop-blur-[2px]" />
          <div className="paper slide-in absolute inset-y-0 left-0 flex w-[min(88vw,380px)] flex-col border-r-2 border-ink shadow-2xl">
            <div className="flex items-center justify-between border-b-2 border-ink px-4 py-3">
              <p className="font-display text-xl font-black tracking-tight">Index</p>
              <button type="button" onClick={() => setDrawer(false)} className="rounded-full p-2 hover:bg-paper-2" aria-label="Close index">
                <Close className="h-6 w-6" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto overscroll-contain px-2 py-3">{Index}</div>
          </div>
        </div>
      )}

      {/* ---------- floating bits ---------- */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink bg-marker text-ink shadow-[0_10px_24px_-12px_rgb(17_17_17/0.6)] transition-[opacity,transform] duration-300 hover:-translate-y-0.5 ${
          showTop ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[80] flex justify-center px-4">
        {toast && (
          <p className="appear-now rounded-full border-2 border-ink bg-ink px-5 py-2.5 font-cond text-[15px] font-bold uppercase tracking-[0.1em] text-chalk shadow-xl">
            {toast}
          </p>
        )}
      </div>
    </div>
  );
}
