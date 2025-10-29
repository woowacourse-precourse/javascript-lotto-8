import { Console } from '@woowacourse/mission-utils';

class InputView {
  async readString(promptMessage) {
    const input = await Console.readLineAsync(promptMessage);
    return input;
  }
}

export default InputView;
