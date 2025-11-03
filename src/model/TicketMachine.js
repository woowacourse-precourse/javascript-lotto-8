import { MissionUtils } from '@woowacourse/mission-utils';

const LOTTO_PRICE = 1000;
const MIN_LOTTO_NUMBER = 1;
const MAX_LOTTO_NUMBER = 45;
const LOTTO_NUMBER_COUNT = 6;

class TicketMachine {
  #tickets;

  constructor() {
    this.#tickets = [];
  }

  get tickets() {
    return this.#tickets;
  }

  getTicketCount(purchase_amount) {
    return purchase_amount / LOTTO_PRICE;
  }

  // 로또 개수만큼 티켓을 발급합니다.
  issueTickets(ticket_count) {
    if (ticket_count <= 0) return;
    this.#issueSingleTicket();
    this.issueTickets(ticket_count - 1);
  }

  #issueSingleTicket() {
    const numbers = MissionUtils.Random.pickUniqueNumbersInRange(
      MIN_LOTTO_NUMBER,
      MAX_LOTTO_NUMBER,
      LOTTO_NUMBER_COUNT
    ).sort((a, b) => a - b);
    this.#tickets.push(numbers);
  }
}

export default TicketMachine;