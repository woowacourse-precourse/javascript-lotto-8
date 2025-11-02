export function Rank(compareCount, checkBonusMatch) {
  if (compareCount === 6) return 1;
  if (compareCount === 5 && checkBonusMatch) return 2;
  if (compareCount === 5) return 3;
  if (compareCount === 4) return 4;
  if (compareCount === 3) return 5;
}
