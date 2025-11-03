import { RANK_MONEY } from "./constants.js";

export const countMatches = (numbers, winningSet) => {
  return numbers.filter((number) => winningSet.has(number)).length;
};

export const determineRank = (matchCount, bonusMatch) => {
  if (matchCount === 6) return "FIRST";
  if (matchCount === 5 && bonusMatch) return "SECOND";
  if (matchCount === 5) return "THIRD";
  if (matchCount === 4) return "FOURTH";
  if (matchCount === 3) return "FIFTH";
  return null;
};

export const winningResult = (lottoArray, winningNumbers, bonusNumber) => {
  const winningSet = new Set(winningNumbers);
  const counts = { FIRST: 0, SECOND: 0, THIRD: 0, FOURTH: 0, FIFTH: 0 };
  let winningAmount = 0;

  for (let lotto of lottoArray) {
    const numbers = lotto.getNumbers();
    const matchCount = countMatches(numbers, winningSet);
    const bonusMatch = numbers.includes(bonusNumber);
    const rank = determineRank(matchCount, bonusMatch);
    if (!rank) continue;

    counts[rank] += 1;
    winningAmount += RANK_MONEY[rank];
  }
  return { counts, winningAmount };
};

export const getReturnRate = (winningAmount, lottoCount) => {
  return (winningAmount / (lottoCount * 1000)) * 100;
};
