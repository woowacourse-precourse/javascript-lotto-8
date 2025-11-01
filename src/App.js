import Exchanger from "./Exchanger/Exchanger.js";
import Lotto from "./Lotto.js";
import InputPrompt from "./Prompt/Input.js";
import OutputPrompt from "./Prompt/Output.js";

class App {
  async run() {
    try {
      const input = new InputPrompt();
      const output = new OutputPrompt();

      const money = await input.purchaseMoney();
      const exchanger = new Exchanger(money);
      const lottoCount = exchanger.exchangeCount(money);

      output.buyLottoNotify(lottoCount);

      for (let i = 0; i < lottoCount; i++) {
        const lotto = new Lotto(exchanger.makeLotto());
        output.printLotto(lotto.getLottos());
      }

    } catch (error) {
      throw new Error(error.message);
    }
  }
}

export default App;
