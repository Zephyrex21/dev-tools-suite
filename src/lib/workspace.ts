import { useSyncExternalStore } from "react";
import { tools, type ToolMeta } from "./tools";

export function toolName(t: ToolMeta) {
  return ["json","jwt"].includes(t.category) ? t.category.toUpperCase()+" "+t.name : t.name;
}

// Persist only known tool IDs, never editor contents.
function collection(key: string) {
  const listeners = new Set<() => void>();
  let ids: string[] = [];
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    if (Array.isArray(raw)) ids = tools.filter(t=>raw.includes(t.id)).map(t=>t.id).sort((a,b)=>raw.indexOf(a)-raw.indexOf(b));
  } catch { /* Storage may be disabled. */ }
  function update(next: string[]) {
    ids = next;
    try { localStorage.setItem(key,JSON.stringify(ids)); } catch { /* Memory only. */ }
    listeners.forEach(fn=>fn());
  }
  const subscribe = (fn:()=>void) => { listeners.add(fn); return () => { listeners.delete(fn); }; };
  return {
    useIds: () => useSyncExternalStore(subscribe,()=>ids),
    toggle: (id:string) => update(ids.includes(id)?ids.filter(i=>i!==id):[id,...ids]),
    visit: (id:string) => update([id,...ids.filter(i=>i!==id)].slice(0,6)),
    clear: () => update([])
  };
}
export const pins = collection("syntra.pins");
export const recent = collection("syntra.recent");
