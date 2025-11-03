import LottoMachine from "./domain/LottoMachine.js";
import ResultCalculator from "./domain/ResultCalculator.js";
import {
  LOTTO
} from "./utils/Constants.js";
import * as InputParser from "./utils/InputParser.js";
import * as Printer from './io/Printer.js';

class App {
  async run() {
    const money = await this.#askUtilValid(Printer.askMoney, InputParser.money);
    const count = money / LOTTO.PRICE;

    const machine = new LottoMachine();
    const tickets = machine.buy(count);
    Printer.bought(count);
    Printer.tickets(tickets);

    const winning = await this.#askUtilValid(Printer.askWinnig, InputParser.numberCSV);
    const bonus = await this.#askUtilValid(Printer.askBonus, InputParser.bonus, winning);

    const tally = ResultCalculator.tally(tickets, winning, bonus);
    Printer.stats(tally);

    const total = ResultCalculator.totalPrize(tally);
    const roi = (total / money) * 100;
    Printer.roi(Math.round(roi * 10) / 10);
  }


  async #askUtilValid(promptFn, parseFn, ...args) {
    try {
      const raw = await promptFn();
      return parseFn(raw, ...args);
    } catch (e) {
      Printer.error(e);
      return this.#askUtilValid(promptFn, parseFn, ...args);
    }
  }
}


export default App;