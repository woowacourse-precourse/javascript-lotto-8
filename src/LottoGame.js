import { Random } from '@woowacourse/mission-utils';

import { LOTTO_SETTINGS } from './Constants.js';
import Lotto from './Lotto.js';

class LottoGame {
  #lottos; // 구매한 로또 목록 (Lotto[])

  constructor() {
    this.#lottos = [];
  }

  /**
   * 구입 금액으로 로또를 구매합니다.
   * @param {number} purchaseAmount - 1000원 단위의 구입 금액
   */
  buyLottos(purchaseAmount) {
    const ticketCount = purchaseAmount / LOTTO_SETTINGS.pricePerTicket;

    for (let i = 0; i < ticketCount; i += 1) {
      const numbers = this.#generateLottoNumbers();
      const newLotto = new Lotto(numbers);
      this.#lottos.push(newLotto);
    }
  }

  /**
   * 로또 번호 6개를 생성합니다.
   * @returns {number[]} 중복되지 않는 1~45 사이의 숫자 6개
   */
  #generateLottoNumbers() {
    return Random.pickUniqueNumbersInRange(
      LOTTO_SETTINGS.minNumber,
      LOTTO_SETTINGS.maxNumber,
      LOTTO_SETTINGS.numberCount,
    );
  }

  /**
   * 구매한 로또 목록을 반환합니다.
   * @returns {Lotto[]}
   */
  getLottos() {
    return this.#lottos;
  }
}

export default LottoGame;
