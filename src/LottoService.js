import { Console, Random } from "@woowacourse/mission-utils";
import {
  LOTTO_COUNT,
  LOTTO_MAX,
  LOTTO_MIN,
  PRIZE_TABLE,
} from "./constants/constants.js";
import Lotto from "./Lotto.js";
import { printNewLine } from "./utils/output.js";

class LottoService {
  publishLottos(count) {
    const tickets = [];
    for (let i = 0; i < count; i += 1) {
      const numbers = Random.pickUniqueNumbersInRange(
        LOTTO_MIN,
        LOTTO_MAX,
        LOTTO_COUNT
      );
      const sorted = [...numbers].sort((first, second) => first - second);
      new Lotto(sorted);
      tickets.push(sorted);
    }
    return tickets;
  }

  calculateStats(tickets, winningNumbers, bonusNumber) {
    const stats = {
      three: 0,
      four: 0,
      five: 0,
      fiveBonus: 0,
      six: 0,
    };

    for (const ticket of tickets) {
      const matchCount = this.#countMatch(ticket, winningNumbers);
      const hasBonus = ticket.includes(bonusNumber);
      this.#applyStat(stats, matchCount, hasBonus);
    }
    return stats;
  }

  #countMatch(ticket, winningNumbers) {
    let matchedCount = 0;
    for (const number of ticket) {
      if (winningNumbers.includes(number)) {
        matchedCount += 1;
      }
    }
    return matchedCount;
  }

  #applyStat(stats, matchCount, hasBonus) {
    if (matchCount === 6) {
      stats.six += 1;
      return;
    }
    if (matchCount === 5 && hasBonus) {
      stats.fiveBonus += 1;
      return;
    }
    if (matchCount === 5) {
      stats.five += 1;
      return;
    }

    if (matchCount === 4) {
      stats.four += 1;
      return;
    }
    if (matchCount === 3) {
      stats.three += 1;
    }
  }

  printTickets(tickets) {
    Console.print(`${tickets.length}개를 구매했습니다.`);
    for (const ticket of tickets) {
      Console.print(`[${ticket.join(", ")}]`);
    }
  }

  printStats(stats, purchaseAmount) {
    printNewLine();
    Console.print("당첨 통계");
    Console.print("---");
    Console.print(`${PRIZE_TABLE.three.label}${stats.three}개`);
    Console.print(`${PRIZE_TABLE.four.label}${stats.four}개`);
    Console.print(`${PRIZE_TABLE.five.label}${stats.five}개`);
    Console.print(`${PRIZE_TABLE.fiveBonus.label}${stats.fiveBonus}개`);
    Console.print(`${PRIZE_TABLE.six.label}${stats.six}개`);

    const profitRate = this.#calculateProfitRate(stats, purchaseAmount);
    Console.print(`총 수익률은 ${profitRate}%입니다.`);
  }

  #calculateProfitRate(stats, purchaseAmount) {
    const totalPrize =
      stats.three * PRIZE_TABLE.three.money +
      stats.four * PRIZE_TABLE.four.money +
      stats.five * PRIZE_TABLE.five.money +
      stats.fiveBonus * PRIZE_TABLE.fiveBonus.money +
      stats.six * PRIZE_TABLE.six.money;

    const rate = (totalPrize / purchaseAmount) * 100;
    const rounded = Math.round(rate * 10) / 10;
    return new Intl.NumberFormat("ko-KR", {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    }).format(rounded);
  }
}

export default LottoService;
