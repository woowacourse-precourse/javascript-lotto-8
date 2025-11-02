import { LottoTicket, WinningNumbers } from "../models/index.js";
import calculateRank from "../utils/calculateRank.js";
import calculateReturnOnInvestment from "../utils/calculateReturnOnInvestment.js";
import { InputView, OutputView } from "../views/index.js";

class LottoController {
  async run() {
    try {
      const purchaseAmount = await InputView.readAmount();
      const lottoTicket = new LottoTicket(purchaseAmount);

      OutputView.printIssueLottoTicket(
        lottoTicket.getTicketCount(),
        lottoTicket.getTicket()
      );

      const winningNumbersArray = await InputView.readWinningNumbers();
      const bonusNumber = await InputView.readBonusNumber();

      const winningNumbers = new WinningNumbers(
        winningNumbersArray,
        bonusNumber
      );

      const result = calculateRank(lottoTicket, winningNumbers);
      const returnOnInvestment = calculateReturnOnInvestment(
        result,
        Number(purchaseAmount)
      );
      OutputView.printWinningResult(result);
      OutputView.printReturnOnInvestment(returnOnInvestment);
    } catch (error) {
      OutputView.printError(error.message);
      throw error;
    }
  }
}
export default LottoController;
