import InputView from './View/InputView.js';
import OutputView from './View/OutputView.js';
import TicketMachine from './model/TicketMachine.js';
import WinningLotto from './model/WinningLotto.js';
import Lotto from './model/Lotto.js';
import Validator from './utils/validator.js';
import { MissionUtils } from '@woowacourse/mission-utils';

const LOTTO_PRICE = 1000;

const PRIZES = {
  1: 2000000000,
  2: 30000000,
  3: 1500000,
  4: 50000,
  5: 5000,
};

class App {
  #purchaseAmount;
  #lottoCount;
  #purchasedTickets;
  #winningLotto;
  #results;
  #totalPrize;

  constructor() {
    this.#purchasedTickets = [];
    this.#results = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    this.#totalPrize = 0;
  }

  async run() {
    await this.#readPurchaseAmountWithValidation();
    this.#issueLottoTickets();
    this.#printLottoTickets();
    await this.#readWinningLottoWithValidation();
    this.#calculateAndPrintResults();
  }

  async #readPurchaseAmountWithValidation() {
    try {
      const amount = await InputView.readPurchaseAmount();
      Validator.validatePurchaseAmount(amount);
      this.#purchaseAmount = Number(amount);
      this.#lottoCount = this.#purchaseAmount / LOTTO_PRICE;
    } catch (error) {
      MissionUtils.Console.print(error.message);
      await this.#readPurchaseAmountWithValidation();
    }
  }

  #issueLottoTickets() {
    const ticketMachine = new TicketMachine();
    ticketMachine.issueTickets(this.#lottoCount);
    this.#purchasedTickets = ticketMachine.tickets;
  }

  #printLottoTickets() {
    OutputView.printLottoCounts(this.#lottoCount);
    OutputView.printLottoTickets(this.#purchasedTickets);
  }

  async #readWinningLottoWithValidation() {
    const winningNumbers = await this.#readWinningNumbersWithValidation();
    await this.#readBonusNumberWithValidation(winningNumbers);
  }

  async #readWinningNumbersWithValidation() {
    try {
      const numbers = await InputView.readLottoNumbers();
      const lotto = new Lotto(numbers);
      return lotto.numbers;
    } catch (error) {
      MissionUtils.Console.print(error.message);
      return await this.#readWinningNumbersWithValidation();
    }
  }

  async #readBonusNumberWithValidation(winningNumbers) {
    try {
      const bonusNumber = await InputView.readBonusNumber();
      this.#winningLotto = new WinningLotto(winningNumbers, bonusNumber);
    } catch (error) {
      MissionUtils.Console.print(error.message);
      await this.#readBonusNumberWithValidation(winningNumbers); // 오류 시 재귀 호출
    }
  }

  #calculateAndPrintResults() {
    this.#purchasedTickets.forEach(this.#accumulateResult, this);
    const profitRate = (this.#totalPrize / this.#purchaseAmount) * 100;
    OutputView.printWinResults(this.#results, profitRate.toFixed(1));
  }

  #accumulateResult(ticketNumbers) {
    const rank = this.#winningLotto.checkRank(ticketNumbers);
    if (rank > 0 && rank <= 5) this.#incrementRank(rank);
  }

  #incrementRank(rank) {
    this.#results[rank]++;
    this.#totalPrize += PRIZES[rank];
  }
}

export default App;