import { MissionUtils } from '@woowacourse/mission-utils';
import Lotto from '../domain/Lotto.js';
import LottoConstants from '../domain/constants/LottoConstants.js';

export default class LottoMachine {
  /**
   * 로또 한 장을 발행합니다.
   * 랜덤으로 생성된 6개의 번호로 Lotto 인스턴스를 만듭니다.
   * @returns {Lotto} 발행된 로또
   */
  static publishOne() {
    const randomNumbers = MissionUtils.Random.pickUniqueNumbersInRange(
      LottoConstants.MIN_NUMBER,
      LottoConstants.MAX_NUMBER,
      LottoConstants.NUMBERS_COUNT
    );
    return new Lotto(randomNumbers);
  }

  /**
   * 지정된 개수만큼 로또를 발행합니다.
   * @param {number} count - 발행할 로또 개수
   * @returns {Lotto[]} 발행된 로또 배열
   */
  static publish(count) {
    const lottos = [];
    for (let i = 0; i < count; i++) {
      lottos.push(this.publishOne());
    }
    return lottos;
  }
}
