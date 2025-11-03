export const RANKS = {
  FIRST: 1,
  SECOND: 2,
  THIRD: 3,
  FOURTH: 4,
  FIFTH: 5,
};

export const PRIZES = {
  [RANKS.FIRST]: 2000000000,
  [RANKS.SECOND]: 30000000,
  [RANKS.THIRD]: 1500000,
  [RANKS.FOURTH]: 50000,
  [RANKS.FIFTH]: 5000,
};

export function getRank(matchCount, hasBonus) {
  if (matchCount === 6)
    return { rank: RANKS.FIRST, prize: PRIZES[RANKS.FIRST] };
  if (matchCount === 5 && hasBonus)
    return { rank: RANKS.SECOND, prize: PRIZES[RANKS.SECOND] };
  if (matchCount === 5)
    return { rank: RANKS.THIRD, prize: PRIZES[RANKS.THIRD] };
  if (matchCount === 4)
    return { rank: RANKS.FOURTH, prize: PRIZES[RANKS.FOURTH] };
  if (matchCount === 3)
    return { rank: RANKS.FIFTH, prize: PRIZES[RANKS.FIFTH] };

  return null;
}
