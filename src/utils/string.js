export const formatLottosString = (lottos) =>
  lottos.map((lotto) => `[${lotto.getNumbers().join(', ')}]`);
