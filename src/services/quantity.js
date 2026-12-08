/** Ingredient quantity parsing/formatting shared by the recipe view and meal planner. */

const UNICODE_FRACTIONS = {
  '½': 1 / 2, '⅓': 1 / 3, '⅔': 2 / 3, '¼': 1 / 4, '¾': 3 / 4,
  '⅛': 1 / 8, '⅜': 3 / 8, '⅝': 5 / 8, '⅞': 7 / 8,
};

// "1/4", "1 1/2", "1½", "¾", "0.5", "2" -> number. Ranges ("4-5") and words -> NaN,
// so callers leave them as written. parseFloat("1/4") is 1, which is why this exists.
export function parseQuantity(amount) {
  if (amount === null || amount === undefined) return NaN;
  if (typeof amount === 'number') return amount;
  let s = String(amount).trim();
  let extra = 0;
  for (const [ch, val] of Object.entries(UNICODE_FRACTIONS)) {
    if (s.includes(ch)) { extra += val; s = s.replace(ch, ' ').trim(); }
  }
  let m;
  if (s === '') return extra > 0 ? extra : NaN;
  if ((m = s.match(/^(\d+)\s+(\d+)\s*\/\s*(\d+)$/))) return +m[1] + m[2] / m[3] + extra;
  if ((m = s.match(/^(\d+)\s*\/\s*(\d+)$/))) return m[1] / m[2] + extra;
  if (/^\d+(\.\d+)?$/.test(s) || /^\.\d+$/.test(s)) return parseFloat(s) + extra;
  return NaN;
}

// 1.5 -> "1 1/2", 0.25 -> "1/4", 0.4 -> "0.4": kitchen fractions when they fit.
export function formatQuantity(n) {
  if (!isFinite(n)) return '';
  const whole = Math.floor(n + 1e-9);
  const frac = n - whole;
  if (frac < 0.02) return String(whole);
  const fracs = [[1, 8], [1, 4], [1, 3], [3, 8], [1, 2], [5, 8], [2, 3], [3, 4], [7, 8]];
  for (const [a, b] of fracs) {
    if (Math.abs(frac - a / b) < 0.02) return whole ? `${whole} ${a}/${b}` : `${a}/${b}`;
  }
  if (frac > 0.98) return String(whole + 1);
  return n >= 10 ? String(Math.round(n)) : n.toFixed(1).replace(/\.0$/, '');
}
