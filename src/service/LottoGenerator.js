// src/service/LottoGenerator.js
import { Random } from "@woowacourse/mission-utils";
import Lotto from "../model/Lotto.js";

export function LottoGenerator(lottoCount) {
  const generateLotto = [];

  for (let i = 0; i < lottoCount; i++) {
    const nums = Random.pickUniqueNumbersInRange(1, 45, 6);
    const lotto = new Lotto(nums);
    generateLotto.push(lotto.getNumbers());
  }

  return generateLotto;
}
