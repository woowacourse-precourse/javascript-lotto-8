import { Random } from "@woowacourse/mission-utils";
import Lotto from "./Lotto.js";
class LottoGenerator {
  /**
   * @param {number} count
   * @returns {Lotto[]}
   */
  generateLotto(count) {
    const LOTTO_NUMBERS = [];
    for (let i = 0; i < count; i++) {
      const LOTTO_NUMBER = Random.pickUniqueNumbersInRange(1, 45, 6);
      LOTTO_NUMBER.sort((a, b) => a - b);
      const LOTTO = new Lotto(LOTTO_NUMBER);
      LOTTO_NUMBERS.push(LOTTO);
    }
    return LOTTO_NUMBERS;
  }
}
export default LottoGenerator;
