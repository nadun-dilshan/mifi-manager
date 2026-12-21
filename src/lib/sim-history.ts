import { readJson, writeJson } from './store';

export interface SimEvent {
  at: number;
  detected: boolean;
  carrier: string;
}

const KEY = 'history.sim';
const MAX_EVENTS = 20;

export async function recordSimReading(detected: boolean, carrier: string): Promise<SimEvent[]> {
  const events = await readJson<SimEvent[]>(KEY, []);
  const latest = events[0];
  if (latest?.detected === detected && latest.carrier === carrier) return events;

  const next = [{ at: Date.now(), detected, carrier }, ...events].slice(0, MAX_EVENTS);
  await writeJson(KEY, next);
  return next;
}
