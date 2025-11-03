import InputView from "./views/InputView.js";
import OutputView from "./views/OutputView.js";
import LottoModel from "./models/LottoModel.js";
import { Console } from "@woowacourse/mission-utils";
import Lotto from "./Lotto.js";
import { NUM } from "./constants/message.js";
class App {
  async run() {
        try{
            const AMOUNT = await InputView.readPurchaseAmount();
            const NUMOFLOTTO = LottoModel.isValidAmount(AMOUNT);
            Console.print("");
            OutputView.printAmount(NUMOFLOTTO);
            const MY_LOTTOS = LottoModel.generateLottoNumbers(NUMOFLOTTO);
            const MY_LOTTOS_NUMBERS = MY_LOTTOS.map(n => n.numbers);
            OutputView.printMyLotto(MY_LOTTOS_NUMBERS);
            Console.print("");
            const WINNING_NUMBERS = await InputView.readWinningNumbers();
            const WINNING_NUMBER = new Lotto(LottoModel.parseWinningNumbers(WINNING_NUMBERS));
            Console.print("");
            const BONUS_NUMBER = await InputView.readBonusNumber();
            LottoModel.isValidBonusNumber(WINNING_NUMBERS,BONUS_NUMBER);
            const WINNING_TICKETS=LottoModel.countWinningTickets(MY_LOTTOS_NUMBERS,WINNING_NUMBER.numbers,BONUS_NUMBER,NUMOFLOTTO);
            const ROI = LottoModel.calROI(WINNING_TICKETS,AMOUNT);
            Console.print("");
            OutputView.printResult(WINNING_TICKETS,ROI);
        }catch(error){
            Console.print(error.message);
        }
  }
}

export default App;