import { MissionUtils } from "@woowacourse/mission-utils";
import { LOTTO_RANGE_NUMBER } from "./constants.js";
import Lotto from "./Lotto.js";

export default class LottoController {
  static calculateLottoCount(purchaseInput) {
    return purchaseInput / 1000;
  }

  static generateLottoRandomNumbers() {
    return MissionUtils.Random.pickUniqueNumbersInRange(
      LOTTO_RANGE_NUMBER.MIN,
      LOTTO_RANGE_NUMBER.MAX,
      LOTTO_RANGE_NUMBER.LOTTO_NUMBER_COUNT
    );
  }

  static sortLottoRandomNumbers(numbers) {
    return [...numbers].sort((a, b) => a - b);
  }
}
