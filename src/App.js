import { LOTTO_PRICE } from "./constants/constants.js";
import InputHandler from "./InputHandler.js";
import LottoService from "./LottoService.js";
import { printNewLine } from "./utils/output.js";

class App {
  #inputHandler;
  #lottoService;

  constructor() {
    this.#inputHandler = new InputHandler();
    this.#lottoService = new LottoService();
  }

  async run() {
    const purchaseAmount = await this.#inputHandler.readPurchaseAmount();
    const ticketCount = purchaseAmount / LOTTO_PRICE;
    printNewLine();

    const tickets = this.#lottoService.publishLottos(ticketCount);
    this.#lottoService.printTickets(tickets);

    const winningNumbers = await this.#inputHandler.readWinningNumbers();
    const bonusNumber = await this.#inputHandler.readBonusNumber(
      winningNumbers
    );

    const stats = this.#lottoService.calculateStats(
      tickets,
      winningNumbers,
      bonusNumber
    );
    this.#lottoService.printStats(stats, purchaseAmount);
  }
}

export default App;
