import { Console } from "@woowacourse/mission-utils";

export function Rank(compareCount, checkBonusMatch) {
  if (compareCount === 6) return "FIRST";
  if (compareCount === 5 && checkBonusMatch)
    return "SECOND";
  if (compareCount === 5) return "THIRD";
  if (compareCount === 4) return "FOURTH";
  if (compareCount === 3) return "FIFTH";
  return "MISS";
}

export function totalRanks(compareCount, checkBonusMatch) {
  const totalRank = {
    FIRST: 0,
    SECOND: 0,
    THIRD: 0,
    FOURTH: 0,
    FIFTH: 0,
    MISS: 0,
  };

  for (let i = 0; i < compareCount.length; i++) {
    const rank = Rank(compareCount[i], checkBonusMatch[i]);
    totalRank[rank] += 1;
  }

  return totalRank;
}
