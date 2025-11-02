import { Console } from '@woowacourse/mission-utils';

import EventObserver from '../model/EventObserver.js';
import LottoTicket from '../model/LottoTicket.js';
import TicketFactory from '../model/TicketFactory.js';
import ResultCalculator from '../service/ResultCalculator.js';
import { validateAmount, validateBonus, validateEmptyInput, validateLottoNumbers } from '../service/Validator.js';
import { printBonusNumberGuide, printPurchaseAmountGuide, printResult, printTickets, printWinningNumbersGuide } from '../view/ConsoleView.js';

class LotteryController {
  #tickets;
  #observer;
  #main;
  #bonus

  constructor({tickets = null, observer = null} = {}) {
    this.#tickets = tickets;
    this.#observer = observer || new EventObserver();
    this.#observer.subscribe(this.printStatistics);
  }

  async purchaseAndIssue(readLineAsync) {
    printPurchaseAmountGuide();
    const input = await readLineAsync('> ');
    validateEmptyInput(input.trim());
    const amount = Number(input);
    Console.print('');
    validateAmount(amount);

    const numbersArr = TicketFactory.generate(amount / 1000);
    this.#tickets = new LottoTicket(numbersArr);
    printTickets(this.#tickets.getTickets().map(lotto => lotto.getNumbers()));
  }

  async inputWinningNumbers(readLineAsync) {
    printWinningNumbersGuide();
    const input = await readLineAsync('> ');
    validateEmptyInput(input.trim());
    const parts = input.split(',');
    const trimParts = parts.map(n => n.trim());
    const filterEmptyString = trimParts.filter(n => n !== '');
    const main = filterEmptyString.map(Number);
    Console.print('');
    validateLottoNumbers(main);
    this.#main = main;

    return {main};
  }

  async inputBonusNumber(readLineAsync) {
    printBonusNumberGuide();
    const input = await readLineAsync('> ');
    validateEmptyInput(input.trim());
    const bonus = Number(input.trim());
    Console.print('');
    validateBonus(bonus, this.#main);
    this.#bonus = bonus;

    return {bonus};
  }


  get tickets() {
    return this.#tickets;
  }

  get observer() {
    return this.#observer;
  }

  showResult(main, bonus) {
    const tickets = this.#tickets.getTickets();
    const stats = ResultCalculator.aggregate(tickets, main, bonus);
    const profit = ResultCalculator.profit(stats, tickets.length);
    this.#observer.notify({stats, profit});
  }

  printStatistics = ({stats, profit}) => {
    printResult(stats, profit);
  }
}

export default LotteryController;
