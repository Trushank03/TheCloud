import { useSyncExternalStore } from "react";

/** Tiny store: offers the guest picked, carried through to the booking form. */
const KEY = "cloud.picked";
let picked: string[] = [];
try {
  picked = JSON.parse(localStorage.getItem(KEY) || "[]");
} catch {
  picked = [];
}
const subs = new Set<() => void>();

function commit(next: string[]) {
  picked = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
  subs.forEach((s) => s());
}

export function usePicked() {
  return useSyncExternalStore(
    (cb) => {
      subs.add(cb);
      return () => subs.delete(cb);
    },
    () => picked,
  );
}
export function togglePick(id: string) {
  commit(picked.includes(id) ? picked.filter((p) => p !== id) : [...picked, id]);
}
export function clearPicks() {
  commit([]);
}
