import { MissionUtils } from '@woowacourse/mission-utils';
import Lotto from '../Lotto.js';

class LottoGenerator {
  static generate() {
    const numbers = MissionUtils.Random.pickUniqueNumbersInRange(1, 45, 6).sort(
      (a, b) => a - b
    );

    return new Lotto(numbers);
  }
}

export default LottoGenerator;
