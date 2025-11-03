import { MissionUtils } from "@woowacourse/mission-utils";
import { InputView, ResultView } from "../view/index.js";
import { LOTTO } from "../constants/index.js";
import { Lotto, User } from "../models/index.js";
import { PurchaseAmountValidator } from "../utils/index.js";

export class GameController {
  #inputView;
  #draw;
  #resultView;

  constructor() {
    this.#inputView = new InputView();
    this.#resultView = new ResultView();
    this.#draw = null;
  }

  async run() {
    try {
      const user = await this.#processPurchase();
      this.#resultView.printLottos(user.getTickets());
    } catch (error) {
      MissionUtils.Console.print(error.message);
    }
  }

  async #processPurchase() {
    const purchaseAmount = await this.#getPurchaseAmount();
    const lottoCount = purchaseAmount / LOTTO.PRICE;
    this.#resultView.printPurchaseCount(lottoCount);

    const ticketNumbers = Array.from({ length: lottoCount }, () =>
      MissionUtils.Random.pickUniqueNumbersInRange(
        LOTTO.MIN_NUMBER,
        LOTTO.MAX_NUMBER,
        LOTTO.NUMBERS_COUNT
      )
    );
    const tickets = ticketNumbers.map((numbers) => new Lotto(numbers));

    return new User(tickets, purchaseAmount);
  }

  async #getPurchaseAmount() {
    const input = await this.#inputView.readPurchaseAmount();
    const validator = new PurchaseAmountValidator();
    validator.validatePurchaseAmount(input);
    return Number(input);
  }
}
