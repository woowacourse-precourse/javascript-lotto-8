import { Console } from '@woowacourse/mission-utils';
import PurchaseAmount from './domain/PurchaseAmount.js';
import LottoGenerator from './utils/LottoGenerator.js';
import WinningNumbers from './domain/WinningNumbers.js';
import BonusNumber from './domain/BonusNumber.js';
import LottoResult from './domain/LottoResult.js';
import ProfitCalculator from './utils/ProfitCalculator.js';
import { MESSAGE } from './constants/message.js';
import { PRIZE } from './constants/lotto.js';

class App {
  async run() {
    const input = await Console.readLineAsync(MESSAGE.INPUT_PURCHASE_AMOUNT);
    const purchaseAmount = new PurchaseAmount(input);

    const lottos = LottoGenerator.generate(purchaseAmount.getLottoCount());

    Console.print(MESSAGE.PURCHASE_RESULT(purchaseAmount.getLottoCount()));
    lottos.forEach((lotto) =>
      Console.print(`[${lotto.getNumbers().join(', ')}]`),
    );

    const winningInput = await Console.readLineAsync(
      MESSAGE.INPUT_WINNING_NUMBERS,
    );
    const winningNumbers = new WinningNumbers(winningInput);

    const bonusInput = await Console.readLineAsync(MESSAGE.INPUT_BONUS_NUMBER);
    const bonusNumber = new BonusNumber(
      Number(bonusInput),
      winningNumbers.getNumbers(),
    );

    const result = new LottoResult(
      lottos,
      winningNumbers.getNumbers(),
      bonusNumber.value,
    );
    const stats = result.getResult();

    Console.print(MESSAGE.RESULT_TITLE);
    const order = ['FIFTH', 'FOURTH', 'THIRD', 'SECOND', 'FIRST'];
    order.forEach((key) => {
      const info = PRIZE[key];
      Console.print(`${info.LABEL} - ${stats[key]}개`);
    });

    const profitRate = ProfitCalculator.calculate(
      stats,
      purchaseAmount.getAmount(),
    );

    Console.print(MESSAGE.RESULT_PROFIT(profitRate));
  }
}

export default App;
