import Exchanger from "./Entity/Exchanger/Exchanger.js";
import Lotto from "./Entity/Lotto/Lotto.js";
import InputPrompt from "./Prompt/Input.js";
import OutputPrompt from "./Prompt/Output.js";
import Statistics from "./Entity/Statistics/Statistics.js";
import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    try {
      const input = new InputPrompt();
      const output = new OutputPrompt();

      const money = await input.purchaseMoney();
      const exchanger = new Exchanger(money);
      const lottoCount = exchanger.exchangeCount(money);

      output.buyLottoNotify(lottoCount);

      const lottos = [];
      for (let i = 0; i < lottoCount; i++) {
        const lotto = new Lotto(exchanger.makeLotto());
        const lottoNumber = lotto.getLottos();
        lottos.push(lottoNumber);
        output.printLotto(lottoNumber);
      }

      const winningNumbers = await input.winningNumbers();
      const bonusNumber = await input.bonusNumber();
      const totalWinningNumber = [...winningNumbers.split(","), bonusNumber]; 
    
      const statistics = new Statistics(lottos, totalWinningNumber);
      const history = statistics.allComparision();

      output.printStatisticsNotify();
      output.printWinningHistory(history);

      const profit = statistics.getProfit(money);
      output.printProfit(profit);

    } catch (error) {
      Console.print(error.message);
    }
  }
}

export default App;
