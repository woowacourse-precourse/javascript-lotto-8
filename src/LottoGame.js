import { Random } from '@woowacourse/mission-utils';

import { LOTTO_SETTINGS, RANK_KEYS, WINNING_PRIZES } from './Constants.js';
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

  /**
   * 구매한 모든 로또의 당첨 통계를 계산합니다.
   * @returns {object} - 등수별 당첨 횟수 객체 (예: { FIFTH: 1, ... })
   */
  calculateStatistics() {
    const statistics = {};
    RANK_KEYS.forEach((key) => {
      statistics[key] = 0;
    });
    statistics['NONE'] = 0;

    // 구매한 모든 로또를 순회하며 등수 판별 및 횟수 증가
    this.#lottos.forEach((lotto) => {
      const rank = this._getRank(lotto);
      statistics[rank] += 1;
    });

    return statistics;
  }

  /**
   * 당첨 통계와 구입 금액을 바탕으로 총 수익률을 계산합니다.
   * @param {object} statistics - 당첨 통계 객체
   * @param {number} purchaseAmount - 총 구입 금액
   * @returns {number} - 소수점 둘째 자리에서 반올림된 수익률 (숫자)
   */
  calculateProfitRate(statistics, purchaseAmount) {
    // 총 당첨금 계산
    let totalWinnings = 0;
    RANK_KEYS.forEach((rank) => {
      const count = statistics[rank];
      const prize = WINNING_PRIZES[rank];
      totalWinnings += count * prize;
    });

    if (totalWinnings === 0) {
      return 0; // 0으로 나누는 것을 방지 (수익률 0%)
    }

    // 수익률 계산 (백분율)
    const profitRate = (totalWinnings / purchaseAmount) * 100;

    // 소수점 둘째 자리에서 반올림
    return Math.round(profitRate * 10) / 10;
  }
}

export default LottoGame;
