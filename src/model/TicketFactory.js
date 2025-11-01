import { Random } from '@woowacourse/mission-utils';
import { LOTTO } from './constants.js';

class TicketFactory {
  static generate(ticketCount) {
    const min = LOTTO.MIN;
    const max = LOTTO.MAX;
    const count = LOTTO.COUNT;

    const pick = Random.pickUniqueNumbersInRange;
    const sortAsc = (a, b) => a - b;

    return Array.from({ length: ticketCount }, () => {
      const numbers = pick(min, max, count);
      return [...numbers].sort(sortAsc);
    });
  }
}

export default TicketFactory;
