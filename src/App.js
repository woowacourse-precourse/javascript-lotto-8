import { Console } from "@woowacourse/mission-utils";

import { setAmount, setWinning, setBonus } from "./input/index.js";

import {
  generateTickets,
  compareTickets,
  calculateYieldPercentage,
} from "./service/index.js";

import {
  parseAmount,
  parseWinning,
  parseBonus,
  askValidAmount,
  askValidWinning,
  askValidBonus,
} from "./service/index.js";

import {
  formatPurchase,
  formatStatistics,
  formatYield,
} from "./view/index.js";

class App {
  async run() {
    try {
      const amount = await askValidAmount(setAmount, parseAmount);
      const count = amount / 1000;

      const tickets = generateTickets(count);
      Console.print(formatPurchase(tickets));

      const winningNumbers = await askValidWinning(setWinning, parseWinning);
      const bonusNumber = await askValidBonus(setBonus, parseBonus, winningNumbers);

      const stats = compareTickets(tickets, winningNumbers, bonusNumber);
      Console.print(formatStatistics(stats));

      const yieldPercent = calculateYieldPercentage(stats, amount);
      Console.print(formatYield(yieldPercent));
    } catch (e) {
      Console.print(`[ERROR] ${e.message}`);
    }
  }
}

export default App;