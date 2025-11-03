import { Console } from '@woowacourse/mission-utils';

class InputView {
  static async readCost() {
    const cost = await Console.readLineAsync('구입금액을 입력해 주세요.');

    return cost;
  }

  static async readWinningNumbers() {
    const winnerNumbers = await Console.readLineAsync('당첨 번호를 입력해 주세요.');

    return winnerNumbers;
  }

  static async readBonusNumbers() {
    const bonusNumbers = await Console.readLineAsync('보너스 번호를 입력해 주세요.');

    return bonusNumbers;
  }
}

export default InputView;
