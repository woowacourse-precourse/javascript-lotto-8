import { MissionUtils } from '@woowacourse/mission-utils';
import Lotto from '../models/Lotto.js';

export default class LottoService {
  // 로또 번호 생성
  generateOneTicket() {
    const numbers = MissionUtils.Random.pickUniqueNumbersInRange(1, 45, 6);
    return new Lotto(numbers);
  }

  // 지정한 개수만큼 로또 번호 생성
  generateTickets(count) {
    if (count <= 0) {
      return [];
    }

    const tickets = Array.from({ length: count }, () =>
      this.generateOneTicket(),
    );

    return tickets;
  }
}
