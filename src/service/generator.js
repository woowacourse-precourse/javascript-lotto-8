import { Random } from "@woowacourse/mission-utils";
import Lotto from "../Lotto.js";

export function generator() {
  const randomNumbers = Random.pickUniqueNumbersInRange(1, 45, 6);
  return new Lotto(randomNumbers);
}

export function generateTickets(count) {
  const ticketList = [];
  for (let i = 0; i < count; i += 1) {
    ticketList.push(generator());
  }
  return ticketList;
}