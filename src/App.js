import LottoBundle from "./model/LottoBundle.js";
import LottoJudge from "./service/LottoJudge.js";
import LottoMachine from "./service/LottoMachine.js";
import InputView from "./view/InputView.js";
import OutputView from "./view/OutputView.js";

class App {
  async run() {
    const purchaseAmount = await InputView.readPurchaseAmount();
    const lottoMachine = new LottoMachine(purchaseAmount);
    const lottoBundle = new LottoBundle(lottoMachine.getLottos());

    OutputView.printLottoBundle(lottoBundle);

    const winningNumbers = await InputView.readWinningNumbers();
    OutputView.printLineBreak();
    const bonusNumber = await InputView.readBonusNumber();

    const lottoJudge = new LottoJudge(winningNumbers, bonusNumber);
  }
}

export default App;
