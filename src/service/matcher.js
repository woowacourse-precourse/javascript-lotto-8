export const PRIZES = [
  { key: "result1", match: 6, needsBonus: false, label: "6개 일치 (2,000,000,000원)", amount: 2000000000 },
  { key: "result2", match: 5, needsBonus: true,  label: "5개 일치, 보너스 볼 일치 (30,000,000원)", amount: 30000000 },
  { key: "result3", match: 5, needsBonus: false, label: "5개 일치 (1,500,000원)", amount: 1500000 },
  { key: "result4", match: 4, needsBonus: false, label: "4개 일치 (50,000원)", amount: 50000 },
  { key: "result5", match: 3, needsBonus: false, label: "3개 일치 (5,000원)", amount: 5000 },
];

export function compareNumbers(nums, winning, bonus) {
  const winSet = new Set(winning);
  let match = 0;
  for (const n of nums) {
    if (winSet.has(n)) match += 1;
  }
  const hasBonus = nums.includes(bonus);
  if (match === 6) return "result1";
  if (match === 5 && hasBonus) return "result2";
  if (match === 5) return "result3";
  if (match === 4) return "result4";
  if (match === 3) return "result5";
  return null;
}

export function compareTickets(tickets, winning, bonus) {
  const map = { result1: 0, result2: 0, result3: 0, result4: 0, result5: 0 };
  tickets.forEach(t => {
    const key = compareNumbers(t.getNumbers(), winning, bonus);
    if (key) map[key] += 1;
  });
  return { counts: map, prizes: PRIZES };
}