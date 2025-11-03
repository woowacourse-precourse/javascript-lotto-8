import InputView from './InputView.js';
import OutputView from './OutputView.js';
import Lotto from './Lotto.js';
import Validator from './Validator.js';
import LottoIssuer from './LottoIssuer.js';
import StatisticsCalculator from './StatisticsCalculator.js';

class App {
  #lottos;
  #purchaseAmount;

  async run() {
    await this.#getPurchaseAmount();
    this.#issueLottos();
    
    const winningLotto = await this.#getWinningLotto();
    const bonusNumber = await this.#getBonusNumber(winningLotto);
    
    this.#showResults(winningLotto, bonusNumber);
  }

  async #getPurchaseAmount() {
    while (true) { 
      try { 
        const amountStr = await InputView.readPurchaseAmount();
        const amount = Number(amountStr);
        Validator.validatePurchaseAmount(amount);
        this.#purchaseAmount = amount;
        return; 
      } catch (error) { 
        OutputView.printError(error.message);
      }
    }
  }

  #issueLottos() {
    this.#lottos = LottoIssuer.issueLottos(this.#purchaseAmount);
    OutputView.printPurchaseCount(this.#lottos.length);
    OutputView.printLottos(this.#lottos);
  }

  async #getWinningLotto() {
    while (true) {
      try {
        const numbersStr = await InputView.readWinningNumbers();
        const numbers = numbersStr.split(',').map(Number);
        Validator.validateWinningNumbers(numbers); 
        return new Lotto(numbers);
      } catch (error) {
        OutputView.printError(error.message);
      }
    }
  }

  async #getBonusNumber(winningLotto) {
    while (true) {
      try {
        const bonusStr = await InputView.readBonusNumber();
        const bonusNumber = Number(bonusStr);
        Validator.validateBonusNumber(bonusNumber, winningLotto.getNumbers());
        return bonusNumber;
      } catch (error) {
        OutputView.printError(error.message);
      }
    }
  }
  
  #showResults(winningLotto, bonusNumber) {
    const results = StatisticsCalculator.calculateResults(
      this.#lottos, winningLotto, bonusNumber
    );
    
    const profitRate = StatisticsCalculator.calculateProfitRate(
      results, this.#purchaseAmount
    );
    
    OutputView.printStatistics(results);
    OutputView.printProfitRate(profitRate);
  }
}

export default App;