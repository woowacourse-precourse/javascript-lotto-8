import { Console } from '@woowacourse/mission-utils';

import LotteryController from './controller/LotteryController.js';
import { printError } from './view/ConsoleView.js';

class App {
  #controller;

  constructor(controller = null) {
    this.#controller = controller || new LotteryController();
  }

  async run() {
    await this.purchaseAndIssueLoop();
    const { main } = await this.inputWinningNumbersLoop();
    const { bonus } = await this.inputBonusNumberLoop(main);
    this.#controller.showResult(main, bonus);
  }

  async purchaseAndIssueLoop() {
    try {
      await this.#controller.purchaseAndIssue(Console.readLineAsync);
    } catch (e) {
      printError(e.message);
      await this.purchaseAndIssueLoop();
    }
  }

  async inputWinningNumbersLoop() {
    try {
      return await this.#controller.inputWinningNumbers(Console.readLineAsync);
    } catch (e) {
      printError(e.message);
      return await this.inputWinningNumbersLoop();
    }
  }

  async inputBonusNumberLoop(main) {
    try {
      return await this.#controller.inputBonusNumber(
          Console.readLineAsync, main);
    } catch (e) {
      printError(e.message);
      return await this.inputBonusNumberLoop(main);
    }
  }
}

export default App;
