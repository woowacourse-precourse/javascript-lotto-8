import { Random } from "@woowacourse/mission-utils";

export function LottoGenerator(lottoNumber) {
  const generateLotto = [];

  for (let i = 0; i < lottoNumber; i++) {
    const lottoValue = Random.pickUniqueNumbersInRange(
      1,
      45,
      6
    );
    generateLotto.push(lottoValue);
    generateLotto[i].sort((a, b) => a - b);

    const generateLottoValue = generateLotto[i];

    return generateLottoValue;
  }
}
