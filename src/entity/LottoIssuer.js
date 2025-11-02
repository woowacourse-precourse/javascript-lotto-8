import { MissionUtils } from '@woowacourse/mission-utils';
import Lotto from './Lotto.js';

class LottoIssuer {
  issue(count) {
    const lottos = [];

    for (let i = 0; i < count; i++) {
      const numbers = MissionUtils.Random.pickUniqueNumberInRange(1, 45, 6);
      const sorted = numbers.sort((a, b) => a - b);
      lottos.push(new Lotto(sorted));
    }

    return lottos;
  }
}

export default LottoIssuer;
