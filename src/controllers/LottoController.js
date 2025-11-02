import LOTTO_RULE from "../constants/lottoRule.js";
import { LottoTicket, WinningNumbers } from "../models/index.js";
import calculateRank from "../utils/calculateRank.js";
import calculateReturnOnInvestment from "../utils/calculateReturnOnInvestment.js";
import { InputView, OutputView } from "../views/index.js";

class LottoController {
  #lottoTicket;
  #winningNumbers;

  async run() {
    try {
      this.#lottoTicket = await this.#inputLottoTicket();
      OutputView.printIssueLottoTicket(
        this.#lottoTicket.getTicketCount(),
        this.#lottoTicket.getTicket()
      );

      this.#winningNumbers = new WinningNumbers();
      await this.#inputWinningNumbers();
      await this.#inputBonusNumber();

      this.#printResult();
    } catch (error) {
      OutputView.printError(error.message);
      throw error;
    }
  }

  async #inputLottoTicket() {
    while (true) {
      try {
        const amount = await InputView.readAmount();
        const lottoTicket = new LottoTicket(amount);

        return lottoTicket;
      } catch (error) {
        OutputView.printError(error.message);
      }
    }
  }

  async #inputWinningNumbers() {
    while (true) {
      try {
        const winningNumbersArray = await InputView.readWinningNumbers();
        this.#winningNumbers.setWinningNumbers(winningNumbersArray);
        return;
      } catch (error) {
        OutputView.printError(error.message);
      }
    }
  }

  async #inputBonusNumber() {
    while (true) {
      try {
        const bonusNumber = await InputView.readBonusNumber();
        this.#winningNumbers.setBonusNumber(bonusNumber);
        return;
      } catch (error) {
        OutputView.printError(error.message);
      }
    }
  }

  async #printResult() {
    const rank = calculateRank(this.#lottoTicket, this.#winningNumbers);
    const amount = this.#lottoTicket.getTicketCount() * LOTTO_RULE.LOTTO_UNIT;
    const returnOnInvestment = calculateReturnOnInvestment(rank, amount);

    OutputView.printWinningResult(rank);
    OutputView.printReturnOnInvestment(returnOnInvestment);
  }
}
export default LottoController;
