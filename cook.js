// Helpers for scaling ingredients and cook-mode timers. Check: node cook.test.js
const FRACTIONS = [[1/8,"1/8"],[1/4,"1/4"],[1/3,"1/3"],[3/8,"3/8"],[1/2,"1/2"],[5/8,"5/8"],[2/3,"2/3"],[3/4,"3/4"],[7/8,"7/8"]];
const AMOUNT = "\\d+ \\d+/\\d+|\\d+/\\d+|\\d+(?:\\.\\d+)?";

function toNumber(s) {
  return s.split(" ").reduce((sum, p) => { const [a, b] = p.split("/"); return sum + a / (b || 1); }, 0);
}
function formatAmount(n, metric) {
  if (metric) return String(n >= 10 ? Math.round(n) : Math.round(n * 10) / 10);
  const whole = Math.floor(n + 1e-9), rest = n - whole;
  if (rest < 0.04) return String(whole || Math.round(n * 100) / 100);
  if (rest > 0.96) return String(whole + 1);
  const f = FRACTIONS.reduce((a, b) => Math.abs(b[0] - rest) < Math.abs(a[0] - rest) ? b : a)[1];
  return whole ? `${whole} ${f}` : f;
}
// Every number is an amount, except sizes, percentages and temperatures (2 cm, 9-inch, 70%, 180°C).
function scaleText(text, mult) {
  if (mult === 1) return text;
  const re = new RegExp(`(?<![\\d./])(${AMOUNT})(?:([–-])(${AMOUNT}))?(?!\\.?\\d|/)(?!(?:[–-]\\d[\\d.]*)?\\s*(?:%|°|cm\\b|mm\\b|-?\\s?inch))`, "g");
  return text.replace(re, (m, a, dash, b, at) => {
    const after = text.slice(at + m.length), metric = /^\s*(g|kg|ml|l|oz)\b/i.test(after);
    const f = (x) => formatAmount(toNumber(x) * mult, metric);
    return f(a) + (b ? dash + f(b) : "") + (metric || /^\s*(tbsp|tsp)\b/i.test(after) || toNumber(b || a) > 1 === toNumber(b || a) * mult > 1 ? "" : "\u0000");
  }).replace(/(\S+)\u0000((?: [\w-]+){0,2}? (?:cup|egg yolk|egg white|egg|onion|carrot|stalk|head|shank|pack|piece|clove|lemon|bone))(s?)\b/g,
    (m, n, words, s) => n + words + (s ? "" : "s")).replace(/\u0000/g, "");
}
// "Bake 10–12 minutes" -> a 10 min timer: the lower end, so you check early.
function findTimers(step) {
  const out = [];
  for (const [, n, unit] of step.matchAll(/(\d+)(?:[–-]\d+)?\s*(seconds?|minutes?|min|hours?|hr)\b/gi)) {
    const u = unit[0].toLowerCase(), secs = n * { s: 1, m: 60, h: 3600 }[u];
    if (!out.some((t) => t.secs === secs)) out.push({ secs, label: `${n} ${{ s: "sec", m: "min", h: "hr" }[u]}` });
  }
  return out;
}
function clock(secs) {
  const s = Math.max(0, Math.ceil(secs)), two = (n) => String(n).padStart(2, "0");
  return s >= 3600 ? `${Math.floor(s / 3600)}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}` : `${Math.floor(s / 60)}:${two(s % 60)}`;
}
function beep(ctx) {
  navigator.vibrate?.([400, 200, 400, 200, 400]);
  if (!ctx) return;
  for (let i = 0; i < 6; i++) {
    const o = ctx.createOscillator(), g = ctx.createGain(), at = ctx.currentTime + i * 0.5;
    o.frequency.value = 880; g.gain.value = 0.3;
    o.connect(g).connect(ctx.destination); o.start(at); o.stop(at + 0.25);
  }
}
if (typeof module !== "undefined") module.exports = { scaleText, findTimers, clock };
