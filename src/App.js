import InputView from './view/InputView.js';
import OutputView from './view/OutputView.js';
import LottoGame from './LottoGame.js';
import { Console } from '@woowacourse/mission-utils';

class App {
  async run() {
    try {
      const lottoGame = await this.#initializeGame();
      await this.#setWinningNumbers(lottoGame);
      this.#printResult(lottoGame);
    } catch (error) {
      Console.print(error.message);
    } finally {
      Console.close();
    }
  }

  // 구입 금액 입력 및 로또 발행
  async #initializeGame() {
    const purchaseAmount = await InputView.readPurchaseAmount();
    const lottoGame = new LottoGame(purchaseAmount);
    OutputView.printLottoPurchaseResult(lottoGame.getLottos());
    return lottoGame;
  }

  // 당첨 번호 및 보너스 번호 입력
  async #setWinningNumbers(lottoGame) {
    const winningNumbers = await InputView.readWinningNumbers();
    lottoGame.setWinningNumbers(winningNumbers);

    const bonusNumber = await InputView.readBonusNumber(winningNumbers);
    lottoGame.setBonusNumber(bonusNumber);
  }

  // 결과 출력
  #printResult(lottoGame) {
    const statistics = lottoGame.getWinningStatistics();
    OutputView.printWinningStatistics(statistics);

    const profitRate = lottoGame.getProfitRate(statistics);
    OutputView.printProfitRate(profitRate);
  }
}

export default App;