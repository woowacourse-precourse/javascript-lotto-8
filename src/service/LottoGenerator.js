import { Random } from "@woowacourse/mission-utils";

export function LottoGenerator(lottoCount) {
  const generateLotto = [];

  for (let i = 0; i < lottoCount; i++) {
    const lottoValue = Random.pickUniqueNumbersInRange(
      1,
      45,
      6
    );
    generateLotto.push(lottoValue);
    generateLotto[i].sort((a, b) => a - b);
  }

  return generateLotto;
}
