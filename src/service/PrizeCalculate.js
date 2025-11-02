import { Console } from "@woowacourse/mission-utils";
import { PRIZE } from "./Prize.js";

export function calculateTotalPrize(totalRank) {
  let total = 0;
  total += totalRank.FIRST * PRIZE.FIRST;
  total += totalRank.SECOND * PRIZE.SECOND;
  total += totalRank.THIRD * PRIZE.THIRD;
  total += totalRank.FOURTH * PRIZE.FOURTH;
  total += totalRank.FIFTH * PRIZE.FIFTH;

  Console.print(total);
  return total;
}
