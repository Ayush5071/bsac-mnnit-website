// One drawn icon family: 24px grid, 1.75 stroke, round joins.
const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
};

export function ArrowRight(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 12h15" />
      <path d="M13.5 6.5 19 12l-5.5 5.5" />
    </svg>
  );
}

export function ArrowDown(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 4v15" />
      <path d="M6.5 13.5 12 19l5.5-5.5" />
    </svg>
  );
}

export function ArrowUpRight(props) {
  return (
    <svg {...base} {...props}>
      <path d="M7 17 17 7" />
      <path d="M8.5 7H17v8.5" />
    </svg>
  );
}

export function Calendar(props) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
      <path d="M8 13h.01M12 13h.01M16 13h.01M8 16.5h.01M12 16.5h.01" strokeWidth="2.4" />
    </svg>
  );
}

export function Pin(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  );
}

export function People(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="9" cy="8.5" r="3" />
      <path d="M3.5 19c.4-3.3 2.5-5.2 5.5-5.2s5.1 1.9 5.5 5.2" />
      <circle cx="16.5" cy="9" r="2.4" />
      <path d="M15.8 13.9c2.6-.2 4.4 1.5 4.7 4.6" />
    </svg>
  );
}

export function Clock(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

export function Instagram(props) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.9" />
      <path d="M17.2 6.8h.01" strokeWidth="2.6" />
    </svg>
  );
}

export function LinkedIn(props) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <path d="M8 10.5V16M8 7.6v.01" strokeWidth="2" />
      <path d="M11.5 16v-5.5M11.5 13c0-1.7 1-2.6 2.4-2.6 1.4 0 2.1.9 2.1 2.6V16" />
    </svg>
  );
}

export function Tree(props) {
  return (
    <svg {...base} {...props}>
      <rect x="8.5" y="3" width="7" height="4.5" rx="1" />
      <path d="M12 7.5V11M5 11h14M5 11v3M12 11v3M19 11v3" />
      <rect x="2.5" y="14" width="5" height="4" rx="1" />
      <rect x="9.5" y="14" width="5" height="4" rx="1" />
      <rect x="16.5" y="14" width="5" height="4" rx="1" />
    </svg>
  );
}

export function Menu(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 7.5c3-.6 10.5-.5 16 0" />
      <path d="M4 12c4.5.4 11-.3 16 0" />
      <path d="M4 16.5c3.5-.4 9.5.4 16-.1" />
    </svg>
  );
}

export function Close(props) {
  return (
    <svg {...base} {...props}>
      <path d="M6 6.5c4 3.4 8 7.4 12 11" />
      <path d="M18 6c-3.8 3.9-7.9 7.8-12 12" />
    </svg>
  );
}
