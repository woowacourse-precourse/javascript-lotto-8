import { Console } from '@woowacourse/mission-utils';
import PurchaseAmount from './domain/PurchaseAmount.js';
import LottoGenerator from './utils/LottoGenerator.js';
import WinningNumbers from './domain/WinningNumbers.js';
import BonusNumber from './domain/BonusNumber.js';
import { MESSAGE } from './constants/message.js';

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
    Console.print(`당첨 번호: [${winningNumbers.getNumbers().join(', ')}]`);

    const bonusInput = await Console.readLineAsync(MESSAGE.INPUT_BONUS_NUMBER);
    const bonusNumber = new BonusNumber(
      Number(bonusInput),
      winningNumbers.getNumbers(),
    );
    Console.print(`보너스 번호: ${bonusNumber.value}`);
  }
}

export default App;
