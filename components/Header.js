"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/content";
import { Close, Menu } from "./Icons";
import LiveCta from "./LiveCta";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isCurrent = (href) => !href.includes("#") && pathname?.startsWith(href);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled || open
          ? "bg-paper/92 shadow-[0_1px_0_var(--color-rule),0_8px_24px_-18px_rgb(17_17_17/0.35)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[var(--header-h)] max-w-[1320px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-10">
        <Link href="/" className="shrink-0" aria-label="BSAC home">
          <Image
            src="/brand/logo-ink.png"
            alt="BSA. Business Strategy and Analytics Club, MNNIT"
            width={471}
            height={254}
            priority
            className="h-10 w-auto sm:h-11"
          />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-5 font-cond text-[15px] xl:gap-8 font-semibold uppercase tracking-[0.14em]">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  className={`mark-hover pb-0.5 text-ink no-underline ${isCurrent(item.href) ? "!bg-[length:100%_0.32em]" : ""}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <LiveCta
            className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-4 py-2 font-cond text-[14px] font-semibold uppercase tracking-[0.12em] text-chalk no-underline transition-colors duration-200 hover:bg-marker hover:text-ink"
            dotClassName="bg-marker group-hover:bg-ink"
            live={
              <span>
                Events live<span className="hidden sm:inline"> · Register</span>
              </span>
            }
            over={<span>Follow BSAC</span>}
          />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-paper-2 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <Close className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        className={`overflow-hidden border-t border-rule transition-[max-height,opacity] duration-300 ease-out lg:hidden ${
          open ? "max-h-[28rem] opacity-100" : "pointer-events-none max-h-0 border-transparent opacity-0"
        }`}
      >
        <ul className="px-4 py-3 sm:px-6">
          {nav.map((item) => (
            <li key={item.href} className="border-b border-rule last:border-0">
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isCurrent(item.href) ? "page" : undefined}
                className={`block py-3.5 font-display text-2xl font-extrabold tracking-tight no-underline ${
                  isCurrent(item.href) ? "text-marker-deep" : "text-ink"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
