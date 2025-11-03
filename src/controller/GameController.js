import { MissionUtils } from "@woowacourse/mission-utils";
import { InputView, ResultView } from "../view/index.js";
import { LOTTO, IO_MESSAGES } from "../constants/index.js";
import { Draw, Lotto, User, Result } from "../models/index.js";
import {
  PurchaseAmountValidator,
  LottoNumbersValidator,
  BonusNumberValidator,
} from "../utils/index.js";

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

      await this.#processDraw();

      this.#processResults(user);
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

  async #processDraw() {
    const winningLotto = await this.#getWinningLotto();
    const bonusNumber = await this.#getBonusNumber(winningLotto.getNumbers());
    this.#draw = new Draw(winningLotto.getNumbers(), bonusNumber);
  }

  async #getWinningLotto() {
    const input = await this.#inputView.readWinningNumbers();
    const numbers = input
      .split(IO_MESSAGES.DELIMITER_WINNING_NUMBERS)
      .map((number) => Number(number.trim()));
    const validator = new LottoNumbersValidator();
    validator.validateLottoNumbers(numbers);
    return new Lotto(numbers);
  }

  async #getBonusNumber(winningNumbers) {
    const input = await this.#inputView.readBonusNumber();
    const validator = new BonusNumberValidator();
    validator.validateBonusNumber(input, winningNumbers);
    return Number(input);
  }

  #processResults(user) {
    const result = new Result(user.getTickets(), this.#draw);
    const returnRate = result.getReturnRate(user.getPurchaseAmount());
    this.#resultView.printResults(result.getResults(), returnRate);
  }
}
