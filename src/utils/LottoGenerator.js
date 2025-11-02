import { Random } from '@woowacourse/mission-utils';
import { LOTTO } from '../constants/lotto.js';
import Lotto from '../domain/Lotto.js';

class LottoGenerator {
  static generate(count) {
    const lottos = [];

    for (let i = 0; i < count; i += 1) {
      const numbers = Random.pickUniqueNumbersInRange(
        LOTTO.MIN_NUMBER,
        LOTTO.MAX_NUMBER,
        LOTTO.NUMBERS_PER_TICKET,
      );
      lottos.push(new Lotto(numbers));
    }

    return lottos;
  }
}

export default LottoGenerator;
