// Wheel result — runs on the n8n server, so visitors can't see it.

// Chance of each prize, in percent. Edit these numbers to change the odds.
// They don't have to add up to exactly 100 — they are scaled automatically.
const ODDS = [
  { value: 50,   percent: 95 },
  { value: 100,  percent: 5 },
  { value: 200,  percent: 1 },
  { value: 500,  percent: 0.05 },
  { value: 1000, percent: 0.01 },
];

// Optional override: set to a prize amount (e.g. 50) to ALWAYS give that amount.
// Leave as null to use the odds above.
const FIXED_PRIZE = null;

let value;
const fixed = ODDS.find((o) => o.value === FIXED_PRIZE);

if (fixed) {
  value = fixed.value;
} else {
  const total = ODDS.reduce((sum, o) => sum + o.percent, 0);
  let roll = Math.random() * total;
  value = ODDS[ODDS.length - 1].value; // safety fallback
  for (const o of ODDS) {
    if (roll < o.percent) {
      value = o.value;
      break;
    }
    roll -= o.percent;
  }
}

return [{ json: { value } }];
