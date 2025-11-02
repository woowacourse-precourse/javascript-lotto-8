import { MissionUtils } from '@woowacourse/mission-utils';
import Lotto from '../model/Lotto.js';

class LottoService {
  #money;

  constructor({ money }) {
    this.#money = money;
  }

  buy() {
    const count = this.#money.countOf();
    return Array.from({ length: count }, () => LottoService.#createLotto());
  }

  static #createLotto() {
    const random = MissionUtils.Random.pickUniqueNumbersInRange(1, 45, 6);
    return Lotto.of(random);
  }
}

export default LottoService;
