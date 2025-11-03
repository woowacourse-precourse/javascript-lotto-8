import { Console } from '@woowacourse/mission-utils';
import { MESSAGE } from '../constants/message.js';

class LottoView {
  static async readPurchaseAmount() {
    return Console.readLineAsync(MESSAGE.INPUT_PURCHASE_AMOUNT);
  }

  static async readWinningNumbers() {
    return Console.readLineAsync(MESSAGE.INPUT_WINNING_NUMBERS);
  }

  static async readBonusNumber() {
    Console.print('');
    return Console.readLineAsync(MESSAGE.INPUT_BONUS_NUMBER);
  }

  static printLottos(lottos, count) {
    Console.print('');
    Console.print(MESSAGE.PURCHASE_RESULT(count));
    lottos.forEach((lotto) => {
      Console.print(`[${lotto.getNumbers().join(', ')}]`);
    });
    Console.print('');
  }

  static printError(error) {
    Console.print(error.message);
  }

  static printStatistics(stats, order, prize) {
    Console.print('');
    Console.print(MESSAGE.RESULT_TITLE);
    order.forEach((key) => {
      const info = prize[key];
      Console.print(`${info.LABEL} - ${stats[key]}개`);
    });
  }

  static printProfit(rate) {
    Console.print(MESSAGE.RESULT_PROFIT(rate));
  }
}

export default LottoView;
