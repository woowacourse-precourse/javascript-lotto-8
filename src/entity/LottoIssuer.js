import { MissionUtils } from '@woowacourse/mission-utils';
import Lotto from './Lotto.js';
import { LOTTO } from '../constants/LottoConstants.js';

class LottoIssuer {
  static issue(amount) {
    const count = this.#calculateCount(amount);
    return this.#issueByCount(count);
  }

  static #calculateCount(amount) {
    return Math.floor(amount / LOTTO.PRICE);
  }

  static #issueByCount(count) {
    const lottos = [];

    for (let i = 0; i < count; i++) {
      const numbers = MissionUtils.Random.pickUniqueNumbersInRange(1, 45, 6);
      const sorted = numbers.sort((a, b) => a - b);
      lottos.push(new Lotto(sorted));
    }

    return lottos;
  }
}

export default LottoIssuer;
