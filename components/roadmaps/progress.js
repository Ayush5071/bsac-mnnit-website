"use client";

import { useCallback, useSyncExternalStore } from "react";

// All roadmap progress lives in one localStorage entry:
// { [slug]: { done: { [itemId]: timestamp }, saved: { [itemId]: 1 }, last: itemId } }
const KEY = "bsac:roadmaps:v1";
const EMPTY = Object.freeze({});
const EMPTY_ENTRY = Object.freeze({ done: EMPTY, saved: EMPTY });

let cache = null;
const listeners = new Set();

function read() {
  if (cache) return cache;
  try {
    const parsed = JSON.parse(window.localStorage.getItem(KEY) || "{}");
    cache = parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    cache = {};
  }
  return cache;
}

function write(next) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage full or blocked (private mode): progress still works for this visit.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener) {
  listeners.add(listener);
  const onStorage = (e) => {
    if (e.key === KEY || e.key === null) {
      cache = null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

const getServerSnapshot = () => EMPTY;

function update(slug, fn) {
  const all = read();
  const entry = all[slug] || EMPTY_ENTRY;
  write({ ...all, [slug]: fn(entry) });
}

/** Every roadmap's progress, for the hub cards. */
export function useAllProgress() {
  return useSyncExternalStore(subscribe, read, getServerSnapshot);
}

/** One roadmap's progress plus the actions that change it. */
export function useProgress(slug) {
  const all = useSyncExternalStore(subscribe, read, getServerSnapshot);
  const entry = all[slug] || EMPTY_ENTRY;

  const toggleDone = useCallback(
    (id) =>
      update(slug, (e) => {
        const done = { ...(e.done || {}) };
        if (done[id]) delete done[id];
        else done[id] = Date.now();
        return { ...e, done, last: id };
      }),
    [slug]
  );

  const setManyDone = useCallback(
    (ids, value) =>
      update(slug, (e) => {
        const done = { ...(e.done || {}) };
        const now = Date.now();
        for (const id of ids) {
          if (value) done[id] = done[id] || now;
          else delete done[id];
        }
        return { ...e, done };
      }),
    [slug]
  );

  const toggleSaved = useCallback(
    (id) =>
      update(slug, (e) => {
        const saved = { ...(e.saved || {}) };
        if (saved[id]) delete saved[id];
        else saved[id] = 1;
        return { ...e, saved };
      }),
    [slug]
  );

  const reset = useCallback(() => {
    const all = { ...read() };
    delete all[slug];
    write(all);
  }, [slug]);

  const replace = useCallback(
    (next) => update(slug, () => ({ done: next.done || {}, saved: next.saved || {}, last: next.last })),
    [slug]
  );

  return {
    done: entry.done || EMPTY,
    saved: entry.saved || EMPTY,
    last: entry.last,
    toggleDone,
    setManyDone,
    toggleSaved,
    reset,
    replace,
  };
}
