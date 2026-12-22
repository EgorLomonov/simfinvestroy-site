export const METRIKA_ID = 114078425;

declare global {
  interface Window {
    ym?: (id: number, action: string, ...args: unknown[]) => void;
  }
}

function getCounter() {
  return typeof window === 'undefined' ? undefined : window.ym;
}

export function metrikaHit(url: string): void {
  const ym = getCounter();
  if (typeof ym !== 'function') return;
  ym(METRIKA_ID, 'hit', url, { title: document.title });
}

export function reachGoal(goal: string): void {
  const ym = getCounter();
  if (typeof ym !== 'function') return;
  ym(METRIKA_ID, 'reachGoal', goal);
}
