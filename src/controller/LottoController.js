import { LOTTO } from "../constants/Const.js";

class LottoController {
  /**
   * @param {object} deps
   * @param {import('../view/InputView.js').default} deps.inputView
   * @param {import('../view/OutputView.js').default} deps.outputView
   * @param {import('../service/LottoService.js').default} deps.lottoService
   */
  constructor({ inputView, outputView, lottoService }) {
    this.inputView = inputView;
    this.outputView = outputView;
    this.lottoService = lottoService;
  }

  async start() {
    const amount = await this.inputView.readPurchaseAmount();

    const tickets = this.lottoService.issueTickets(amount / LOTTO.PRICE);
    this.outputView.printPurchase(tickets);

    const winningSet = await this.inputView.readWinningNumbers();
    const bonus = await this.inputView.readBonusNumber(winningSet);

    const rankCounts = this.lottoService.getRankCounts(
      tickets,
      winningSet,
      bonus
    );
    const totalPrize = this.lottoService.getTotalPrize(rankCounts);
    const profitRate = this.lottoService.calcProfitRate(totalPrize, amount);

    this.outputView.printStatistics(rankCounts, profitRate);
  }
}

export default LottoController;
