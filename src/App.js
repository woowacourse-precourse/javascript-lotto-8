import { Console } from "@woowacourse/mission-utils";
import InputHandler from "./InputHandler.js";

class App {
  constructor() {
    this.inputHandler = new InputHandler();
  }

  async run() {
    try {
      const purchaseAmount = await this.inputHandler.readPurchaseAmount();
      const winningNumbers = await this.inputHandler.readWinningNumbers();
      const bonusNumber = await this.inputHandler.readBonusNumber(
        winningNumbers
      );
    } catch (error) {
      Console.print(error.message);
    }
  }
}

export default App;
