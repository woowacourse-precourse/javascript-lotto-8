import { Console } from "@woowacourse/mission-utils";
import { getLottoNumbers } from "./getLottoNumbers.js";

export function getLottoSet(count) {
  const lottoSet = Array(count)
    .fill(0)
    .map(() => {
      return getLottoNumbers();
    });
  lottoSet.forEach((lotto) => Console.print(`[${lotto.join(",")}]`));
  return lottoSet;
}
