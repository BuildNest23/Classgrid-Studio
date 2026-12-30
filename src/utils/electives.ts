import { Assessment } from '../types';

/** Elective groups: subjects that share a group letter are choices, and each student counts only ONE of them. */
export const ELECTIVE_GROUPS = ['A', 'B', 'C'];

type Sub = Assessment['subjects'][number];
type Marks = Record<string, number | 'A' | undefined> | undefined;

export interface CountedSubjects {
  /** subject ids that count towards this student's total and max */
  counted: Set<string>;
  /** groups where no elective has marks yet */
  missing: string[];
  /** groups where more than one elective has marks (only the first counts) */
  both: string[];
}

export function countedSubjects(asmt: Assessment, res: Marks): CountedSubjects {
  const counted = new Set<string>();
  const missing: string[] = [];
  const both: string[] = [];
  const groups = new Map<string, Sub[]>();
  for (const sub of asmt.subjects) {
    if (!sub.elective) counted.add(sub.id);
    else groups.set(sub.elective, [...(groups.get(sub.elective) || []), sub]);
  }
  groups.forEach((subs, g) => {
    const entered = subs.filter(s => res && res[s.id] !== undefined);
    if (entered.length === 0) missing.push(g);
    else {
      counted.add(entered[0].id);
      if (entered.length > 1) both.push(g);
    }
  });
  return { counted, missing, both };
}

/** The subjects to show on this student's report card: counted ones, plus the whole group while still unchosen. */
export function visibleSubjects(asmt: Assessment, res: Marks): Sub[] {
  const { counted, missing } = countedSubjects(asmt, res);
  return asmt.subjects.filter(s => !s.elective || counted.has(s.id) || missing.includes(s.elective));
}

/** "Total max" for headings: compulsory subjects plus the largest option of each elective group. */
export function nominalTotalMax(asmt: Assessment): number {
  let total = 0;
  const best = new Map<string, number>();
  for (const sub of asmt.subjects) {
    const m = Number(sub.max) || 0;
    if (!sub.elective) total += m;
    else best.set(sub.elective, Math.max(best.get(sub.elective) || 0, m));
  }
  best.forEach(v => { total += v; });
  return total;
}

export const hasElectives = (asmt: Assessment) => asmt.subjects.some(s => !!s.elective);

/** Every possible total max, highest first (e.g. "555 / 545" when Bio is 60 and Computer is 50). */
export function totalMaxLabel(asmt: Assessment, joiner = ' / '): string {
  let totals = [0];
  const groups = new Map<string, number[]>();
  for (const sub of asmt.subjects) {
    const m = Number(sub.max) || 0;
    if (!sub.elective) totals = totals.map(t => t + m);
    else groups.set(sub.elective, [...(groups.get(sub.elective) || []), m]);
  }
  groups.forEach(opts => {
    const next = new Set<number>();
    totals.forEach(t => opts.forEach(o => next.add(t + o)));
    totals = Array.from(next).slice(0, 12);
  });
  const uniq = Array.from(new Set(totals)).sort((a, b) => b - a);
  if (uniq.length > 4) return `${uniq[uniq.length - 1]}-${uniq[0]}`;
  return uniq.join(joiner);
}
