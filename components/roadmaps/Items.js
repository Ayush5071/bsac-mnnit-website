"use client";

import { memo, useState } from "react";
import { ArrowUpRight, Book, ChevronDown, FileText, Play, Star } from "../Icons";
import SqlCode from "./SqlCode";

/* ---------- shared bits ---------- */

export function CheckBox({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={`relative mt-0.5 flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[6px] border-2 border-ink transition-[background-color,transform] duration-200 active:scale-90 ${
        checked ? "bg-marker" : "bg-paper hover:bg-marker/20"
      }`}
    >
      {checked && (
        <svg viewBox="0 0 30 24" className="h-4 w-5 overflow-visible" aria-hidden>
          <path
            className="draw-now"
            style={{ "--d": "0ms" }}
            pathLength="1"
            d="M3 13c3 2.5 5.5 5.5 8 8C15 13 21 6 28 2"
            fill="none"
            stroke="var(--color-ink)"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  );
}

function SaveButton({ saved, onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${label} from saved` : `Save ${label} for later`}
      title={saved ? "Saved for later" : "Save for later"}
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
        saved ? "text-marker-deep hover:bg-marker/15" : "text-ink-3 hover:bg-paper-2 hover:text-ink"
      }`}
    >
      <Star className="h-5 w-5" fill={saved ? "var(--color-marker)" : "none"} />
    </button>
  );
}

export function LinkButton({ href, children, icon: Icon = ArrowUpRight, variant = "outline", className = "" }) {
  const styles =
    variant === "solid"
      ? "bg-ink text-chalk hover:bg-marker hover:text-ink border-ink"
      : "border-ink text-ink hover:bg-marker";
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border-2 px-3.5 py-1.5 font-cond text-[14px] font-bold uppercase tracking-[0.1em] no-underline transition-colors duration-200 ${styles} ${className}`}
    >
      <Icon className="h-4 w-4 shrink-0" />
      {children}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

function Shell({ item, done, saved, onToggle, onSave, label, children, aside }) {
  return (
    <li
      id={`it-${item.id}`}
      data-done={done || undefined}
      className="roadmap-item group/item relative flex gap-3.5 border-b border-rule px-1 py-4 transition-colors duration-300 last:border-b-0 sm:gap-4 sm:px-3"
    >
      <CheckBox checked={done} onChange={() => onToggle(item.id)} label={`Mark "${label}" as done`} />
      <div className="min-w-0 flex-1">{children}</div>
      <div className="flex shrink-0 items-start gap-1">
        {aside && <span className="hidden sm:block">{aside}</span>}
        <SaveButton saved={saved} onClick={() => onSave(item.id)} label={label} />
      </div>
    </li>
  );
}

const PRIORITY = {
  must: { label: "Must learn", cls: "bg-ink text-chalk border-ink" },
  important: { label: "Important", cls: "border-ink text-ink" },
};

function Chip({ className = "", children }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border-[1.5px] px-2.5 py-0.5 font-cond text-[12.5px] font-bold uppercase leading-5 tracking-[0.12em] ${className}`}
    >
      {children}
    </span>
  );
}

const titleCls = (done) =>
  `font-display text-[1.08rem] font-extrabold leading-snug tracking-[-0.015em] transition-colors sm:text-[1.15rem] ${
    done ? "text-ink-3" : "text-ink"
  }`;

/* ---------- The Data Playbook: topic + task + resources ---------- */

export const PlaybookItem = memo(function PlaybookItem({ item, done, saved, onToggle, onSave }) {
  const p = PRIORITY[item.pr];
  return (
    <Shell item={item} done={done} saved={saved} onToggle={onToggle} onSave={onSave} label={item.title}>
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
        <h4 className={titleCls(done)}>{item.title}</h4>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <Chip className={p.cls}>{p.label}</Chip>
        <span className="font-cond text-[13px] font-semibold uppercase tracking-[0.14em] text-ink-3">{item.cat}</span>
      </div>
      <p className="mt-3 max-w-[72ch] text-[0.98rem] leading-relaxed text-ink-2">
        <span className="mr-1.5 font-hand text-[1.05rem] text-marker-deep">Build it:</span>
        {item.task}
      </p>
      {item.links.length > 0 && (
        <div className="mt-3.5 flex flex-wrap gap-2">
          {item.links.map((l) => (
            <LinkButton key={l.url} href={l.url} icon={l.kind === "video" ? Play : Book} variant={l.kind === "video" ? "solid" : "outline"}>
              {l.kind === "video" ? "Watch tutorial" : "Read docs"}
            </LinkButton>
          ))}
        </div>
      )}
    </Shell>
  );
});

/* ---------- Pixel Champ: interview questions ---------- */

const QPRI = {
  3: { label: "High", stars: "★★★", cls: "bg-ink text-chalk border-ink" },
  2: { label: "Medium", stars: "★★", cls: "border-ink text-ink" },
  1: { label: "Lower", stars: "★", cls: "border-rule text-ink-3" },
};

export const QuestionItem = memo(function QuestionItem({ item, done, saved, onToggle, onSave, files }) {
  const p = QPRI[item.pr];
  const answer = `${files[item.f]}#${item.a}`;
  return (
    <Shell
      item={item}
      done={done}
      saved={saved}
      onToggle={onToggle}
      onSave={onSave}
      label={item.id}
      aside={
        <LinkButton href={answer}>
          Answer
        </LinkButton>
      }
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[12.5px] font-semibold tracking-tight text-ink-3">{item.id}</span>
        <Chip className={p.cls}>
          <span aria-hidden className="mr-1 tracking-[-0.05em]">{p.stars}</span>
          {p.label}
        </Chip>
      </div>
      <h4 className={`mt-1.5 ${titleCls(done)}`}>{item.title}</h4>
      <LinkButton href={answer} className="mt-3 sm:hidden">
        View answer
      </LinkButton>
    </Shell>
  );
});

/* ---------- ROW and ORDER: LeetCode checklist ---------- */

const DIFF = {
  easy: { label: "Easy", cls: "border-ink text-ink" },
  medium: { label: "Medium", cls: "border-marker-deep bg-marker/25 text-ink" },
  hard: { label: "Hard", cls: "bg-ink text-chalk border-ink" },
};

export const LeetCodeItem = memo(function LeetCodeItem({ item, done, saved, onToggle, onSave }) {
  const d = DIFF[item.d];
  const href = `https://leetcode.com/problems/${item.slug}/`;
  return (
    <Shell
      item={item}
      done={done}
      saved={saved}
      onToggle={onToggle}
      onSave={onSave}
      label={item.title}
      aside={
        <LinkButton href={href} variant="solid">
          Solve
        </LinkButton>
      }
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="tnum font-cond text-[14px] font-bold text-ink-3">{String(item.n).padStart(3, "0")}</span>
        <span className="font-mono text-[12.5px] font-semibold text-ink-3">LC #{item.lc}</span>
        <Chip className={d.cls}>{d.label}</Chip>
      </div>
      <h4 className={`mt-1.5 ${titleCls(done)}`}>{item.title}</h4>
      <LinkButton href={href} variant="solid" className="mt-3 sm:hidden">
        Solve on LeetCode
      </LinkButton>
    </Shell>
  );
});

/* ---------- ROW and ORDER: scenario problem with hidden solution ---------- */

export const ProblemItem = memo(function ProblemItem({ item, done, saved, onToggle, onSave }) {
  const [open, setOpen] = useState(false);
  return (
    <Shell item={item} done={done} saved={saved} onToggle={onToggle} onSave={onSave} label={`Q${item.n}`}>
      <span className="font-mono text-[13px] font-bold text-marker-deep">Q{item.n}</span>
      <h4 className={`mt-0.5 ${titleCls(done)}`}>{item.title}</h4>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="mt-3 inline-flex items-center gap-1.5 rounded-full border-2 border-ink px-3.5 py-1.5 font-cond text-[14px] font-bold uppercase tracking-[0.1em] text-ink transition-colors hover:bg-marker"
      >
        {open ? "Hide solution" : "Show solution"}
        <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="appear-now mt-3">
          <SqlCode code={item.code} label={`Q${item.n} · Solution`} />
        </div>
      )}
    </Shell>
  );
});

/* ---------- COALESCE: read a section, then practice its questions ---------- */

export const GuideItem = memo(function GuideItem({ item, done, saved, onToggle, onSave, reader }) {
  const href = `${reader}#page=${item.page}`;
  if (item.kind === "read") {
    return (
      <Shell
        item={item}
        done={done}
        saved={saved}
        onToggle={onToggle}
        onSave={onSave}
        label={item.title}
        aside={
          <LinkButton href={href} icon={FileText} variant="solid">
            Read · p.{item.page}
          </LinkButton>
        }
      >
        <span className="font-cond text-[13px] font-bold uppercase tracking-[0.16em] text-marker-deep">Lesson</span>
        <h4 className={`mt-0.5 ${titleCls(done)}`}>{item.title}</h4>
        <p className="mt-1 text-[0.95rem] text-ink-2">Theory, worked examples and the interview cheat sheet.</p>
        <LinkButton href={href} icon={FileText} variant="solid" className="mt-3 sm:hidden">
          Read from page {item.page}
        </LinkButton>
      </Shell>
    );
  }
  return (
    <Shell
      item={item}
      done={done}
      saved={saved}
      onToggle={onToggle}
      onSave={onSave}
      label={item.title}
      aside={
        <LinkButton href={href}>
          Solution · p.{item.page}
        </LinkButton>
      }
    >
      <span className="font-cond text-[13px] font-bold uppercase tracking-[0.16em] text-ink-3">Question {item.n}</span>
      <h4 className={`mt-0.5 ${titleCls(done)}`}>{item.title}</h4>
      {item.desc && <p className="mt-1.5 max-w-[72ch] text-[0.97rem] leading-relaxed text-ink-2">{item.desc}</p>}
      <LinkButton href={href} className="mt-3 sm:hidden">
        Solution on page {item.page}
      </LinkButton>
    </Shell>
  );
});
