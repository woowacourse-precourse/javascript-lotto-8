import { LottoTicket, WinningNumbers } from "../models/index.js";
import calculateRank from "../utils/calculateRank.js";
import calculateReturnOnInvestment from "../utils/calculateReturnOnInvestment.js";
import { InputView, OutputView } from "../views/index.js";

class LottoController {
  async run() {
    try {
      const purchaseAmount = await InputView.readAmount();
      OutputView.printEmptyLine();
      const lottoTicket = new LottoTicket(purchaseAmount);

      OutputView.printIssueLottoTicket(
        lottoTicket.getTicketCount(),
        lottoTicket.getTicket()
      );

      const winningNumbersArray = await InputView.readWinningNumbers();
      OutputView.printEmptyLine();
      const bonusNumber = await InputView.readBonusNumber();
      OutputView.printEmptyLine();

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
