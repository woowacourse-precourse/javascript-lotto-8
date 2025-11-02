import { MissionUtils } from '@woowacourse/mission-utils';
import Lotto from '../model/Lotto.js';
import { LOTTO } from '../constant/index.js';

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
    const random = MissionUtils.Random.pickUniqueNumbersInRange(
      LOTTO.RANGE_MIN,
      LOTTO.RANGE_MAX,
      LOTTO.LENGTH
    );
    return Lotto.of(random);
  }
}

export default LottoService;
