import { MissionUtils } from '@woowacourse/mission-utils';

class LottoMachine {
  static generateLottoNumbers() {
    const numbers = MissionUtils.Random.pickUniqueNumbersInRange(1, 45, 6);
    return numbers.sort((a, b) => a - b);
  }
}

export default LottoMachine;
