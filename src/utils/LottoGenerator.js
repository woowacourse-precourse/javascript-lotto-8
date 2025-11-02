import { Random } from '@woowacourse/mission-utils';
import Lotto from '../domain/Lotto.js';

class LottoGenerator {
  static generate(count) {
    const lottos = [];

    for (let i = 0; i < count; i += 1) {
      const numbers = Random.pickUniqueNumbersInRange(1, 45, 6);
      lottos.push(new Lotto(numbers));
    }

    return lottos;
  }
}

export default LottoGenerator;
