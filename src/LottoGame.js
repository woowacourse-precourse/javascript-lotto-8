import { Random } from '@woowacourse/mission-utils';

import { LOTTO_SETTINGS } from './Constants.js';
import Lotto from './Lotto.js';

class LottoGame {
  #lottos; // 구매한 로또 목록 (Lotto[])
  #winningLotto;
  #bonusNumber;

  constructor() {
    this.#lottos = [];
    this.#winningLotto = null;
    this.#bonusNumber = 0;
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

  /**
   * 당첨 번호 6개를 Lotto 객체로 만들어 저장합니다.
   * @param {number[]} numbers - 유효성 검사를 통과한 당첨번호 6개
   */
  setWinningLotto(numbers) {
    this.#winningLotto = new Lotto(numbers);
  }

  /**
   * 보너스 번호를 저장합니다.
   * @param {number} number - 유효성 검사를 통과한 보너스 번호
   */
  setBonusNumber(number) {
    this.#bonusNumber = number;
  }

  /**
   * 로또 1장의 등수를 판별합니다.
   * @param {Lotto} lotto - 사용자가 구매한 로또 1장
   * @returns {string} - 등수 키 (예: 'FIRST', 'SECOND', ..., 'NONE')
   */
  _getRank(lotto) {
    const userNumbers = lotto.getNumbers();
    const winningNumbers = this.#winningLotto.getNumbers();

    // 일치하는 번호 개수
    const matchCount = userNumbers.filter((n) => winningNumbers.includes(n)).length;

    // 보너스 번호 일치 여부
    const hasBonus = userNumbers.includes(this.#bonusNumber);

    // 등수 판별
    if (matchCount === 6) return 'FIRST';
    if (matchCount === 5 && hasBonus) return 'SECOND';
    if (matchCount === 5) return 'THIRD';
    if (matchCount === 4) return 'FOURTH';
    if (matchCount === 3) return 'FIFTH';

    return 'NONE';
  }
}

export default LottoGame;
