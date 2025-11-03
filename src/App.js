// src/App.js
import LottoGenerator from "./LottoGenerator.js";
import LottoWinningChecker from "./LottoWinningChecker.js";
import InputHandler from "./InputHandler.js";

class App {
  async run() {
    try {
      const inputHandler = new InputHandler();
      const lottoGenerator = new LottoGenerator();

      // 비동기 입력은 꼭 await
      const purchaseAmount = await inputHandler.insertPurchaseAmount();
      const winningNumbers = await inputHandler.insertLottoNumbers();
      const bonusNumber = await inputHandler.insertBonusNumber();

      // 발행 개수 = 금액 / 1000 (정수)
      const count = Math.floor(purchaseAmount / 1000);

      const tickets = lottoGenerator.generateLotto(count);

      const checker = new LottoWinningChecker(winningNumbers, bonusNumber);
      checker.checkWinning(tickets);
    } catch (e) {
      // [ERROR] 포맷 유지
      // 필요시 Console.print로 바꿔도 됨
      throw e;
    }
  }
}

export default App;
