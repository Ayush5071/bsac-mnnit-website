"use client";

import { useState } from "react";
import { Check, Copy } from "../Icons";

const KEYWORDS = new Set(
  (
    "SELECT FROM WHERE AND OR NOT IN IS NULL AS ON JOIN LEFT RIGHT INNER OUTER FULL CROSS GROUP BY ORDER HAVING LIMIT OFFSET " +
    "DISTINCT UNION ALL INTERSECT EXCEPT WITH RECURSIVE CASE WHEN THEN ELSE END INSERT INTO VALUES UPDATE SET DELETE CREATE " +
    "TABLE ALTER ADD DROP TRUNCATE INDEX VIEW PRIMARY KEY FOREIGN REFERENCES UNIQUE DEFAULT CHECK CONSTRAINT OVER PARTITION " +
    "ROWS RANGE BETWEEN UNBOUNDED PRECEDING FOLLOWING CURRENT ROW EXISTS ASC DESC LIKE ILIKE NULLS FIRST LAST MATERIALIZED " +
    "BEGIN COMMIT ROLLBACK EXPLAIN ANALYZE INTERVAL CAST TRUE FALSE RETURNING CONFLICT DO NOTHING COLUMN RENAME TO IF " +
    "TRANSACTION LATERAL FILTER WINDOW USING NATURAL ANY SOME TOP FETCH NEXT ONLY"
  ).split(" ")
);

const TOKEN = /(--[^\n]*)|('(?:[^']|'')*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)(?=\s*\()|([A-Za-z_][A-Za-z0-9_]*)|(\s+)|([^\sA-Za-z0-9_'])/g;

function highlight(code) {
  const out = [];
  let m;
  let i = 0;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(code))) {
    const [t, comment, str, num, fn, word] = m;
    let cls = "";
    if (comment) cls = "text-chalk-2/70 italic";
    else if (str) cls = "text-[#9fe0b0]";
    else if (num) cls = "text-[#f6c177]";
    else if (fn) cls = KEYWORDS.has(fn.toUpperCase()) ? "text-marker font-semibold" : "text-[#8fc7ff]";
    else if (word && KEYWORDS.has(word.toUpperCase())) cls = "text-marker font-semibold";
    out.push(cls ? <span key={i++} className={cls}>{t}</span> : t);
  }
  return out;
}

export default function SqlCode({ code, label = "SQL" }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard blocked: the code is still selectable.
    }
  };
  return (
    <div className="board relative overflow-hidden rounded-md border-2 border-ink">
      <div className="flex items-center justify-between border-b border-chalk/15 px-4 py-2">
        <span className="font-cond text-[12px] font-bold uppercase tracking-[0.2em] text-chalk-2">{label}</span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-cond text-[13px] font-bold uppercase tracking-[0.12em] text-chalk transition-colors hover:bg-chalk/10"
        >
          {copied ? <Check className="h-4 w-4 text-marker" /> : <Copy className="h-4 w-4" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto px-4 py-4 font-mono text-[13.5px] leading-[1.65] text-chalk">
        <code>{highlight(code)}</code>
      </pre>
    </div>
  );
}
