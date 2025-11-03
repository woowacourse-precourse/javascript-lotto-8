import { Console } from '@woowacourse/mission-utils';

class InputView {
  static async readCost() {
    const cost = await Console.readLineAsync('구입금액을 입력해 주세요.');

    return cost;
  }
}

export default InputView;
