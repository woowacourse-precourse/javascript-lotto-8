import { Random } from '@woowacourse/mission-utils'

import Lotto from './Lotto.js';
import { LOTTO_RULES } from './Constant.js';

class LottoIssuer {
  static publishLottos(purchaseAmount) {
    const lottoCount = purchaseAmount / LOTTO_RULES.PRICE;
    const lottos = [];

    for (let i = 0; i < lottoCount; i += 1) {
      const numbers = Random.pickUniqueNumbersInRange(
        LOTTO_RULES.MIN_NUMBER,
        LOTTO_RULES.MAX_NUMBER,
        LOTTO_RULES.NUMBERS_COUNT,
      );

      const lotto = new Lotto(numbers);
      lottos.push(lotto);
    }

    return lottos;
  }
}

export default LottoIssuer;