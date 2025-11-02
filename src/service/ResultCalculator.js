import { PRIZE } from '../model/constants.js';
import WinningStrategy from '../model/WinningStrategy.js';

class ResultCalculator {
  static aggregate(tickets, winningNums, bonus) {
    const stats = {FIRST: 0, SECOND: 0, THIRD: 0, FOURTH: 0, FIFTH: 0};
    tickets.forEach(lotto => {
      const rank =
          WinningStrategy.getRank(lotto.getNumbers(), winningNums, bonus);
      if (rank) stats[rank]++;
    });
    return stats;
  }

  static profit(stats, ticketCount) {
    const entries = Object.entries(stats);
    const totalPrize = entries.reduce((sum, [rank, count]) => {
      const prize = PRIZE[rank] || 0;
      return sum + prize * count;
    }, 0);

    return (totalPrize / (ticketCount * 1000)) * 100;
  }
}

export default ResultCalculator;