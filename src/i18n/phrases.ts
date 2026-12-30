/** [English, Hindi, Marathi, Telugu] */
export type Phrase = [string, string, string, string];

const COLUMN: Record<string, 1 | 2 | 3> = { hi: 1, mr: 2, te: 3 };

/**
 * Translates page text by its English wording and fills in {name} style gaps.
 * Text without a translation stays in English.
 */
export function phrasebook(rows: Phrase[]) {
  const map = new Map(rows.map((r) => [r[0], r]));
  return (text: string, lang: string, vars: Record<string, string> = {}) => {
    const col = COLUMN[lang];
    const out = (col && map.get(text)?.[col]) || text;
    return out.replace(/\{(\w+)\}/g, (gap, key) => vars[key] ?? gap);
  };
}
