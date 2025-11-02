const formatLottosString = (lottos) =>
  lottos.map((lotto) => `[${lotto.getNumbers().join(', ')}]`);

const summaryFormat = (summary) =>
  summary.map(
    (value) =>
      `${value.label} (${value.reward.toLocaleString()}원) - ${value.count}개`
  );

const profitFormat = (profit) => Number(profit).toLocaleString();

export { formatLottosString, summaryFormat, profitFormat };
