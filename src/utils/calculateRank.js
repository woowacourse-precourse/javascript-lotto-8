const matchRank = (matchCount, hasBonus) => {
  if (matchCount === 6) return "first";
  if (matchCount === 5 && hasBonus) return "second";
  if (matchCount === 5) return "third";
  if (matchCount === 4) return "fourth";
  if (matchCount === 3) return "fifth";
  return "none";
};

const getRank = (lotto, winningNumbers) => {
  const lottoNumbers = lotto.getNumbers();
  const matchCount = winningNumbers.countMatch(lottoNumbers);
  const hasBonus = winningNumbers.hasBonusMatch(lottoNumbers);
  return matchRank(matchCount, hasBonus);
};

const createEmptyRank = () => ({
  first: 0,
  second: 0,
  third: 0,
  fourth: 0,
  fifth: 0,
});

const calculateRank = (lottoTicket, winningNumbers) => {
  const rank = createEmptyRank();
  lottoTicket.getTicket().forEach((lotto) => {
    const result = getRank(lotto, winningNumbers);
    if (result !== "none") {
      rank[result] += 1;
    }
  });
  return rank;
};

export default calculateRank;
