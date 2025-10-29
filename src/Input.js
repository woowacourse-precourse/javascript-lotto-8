import { MissionUtils } from '@woowacourse/mission-utils';

class Input {
  static async readPurchaseAmount() {
    while (true) {
      try {
        const amount = await MissionUtils.Console.readLineAsync('구입금액을 입력해 주세요.\n');

        if (!this.#validateAmount(amount)) {
          throw new Error('[ERROR] 구입 금액은 1000원 단위로 입력해야 합니다.');
        }

        return Number(amount);
      } catch (error) {
        MissionUtils.Console.print(error.message);
      }
    }
  }

  static async readWinningNumbers() {
    while (true) {
      try {
        // 당첨 번호 입력 받기
        const input = await MissionUtils.Console.readLineAsync('당첨 번호를 입력해 주세요.\n');

        const winningNumbers = input
          .split(',')
          .map((number) => number.trim())
          .filter(Boolean)
          .map(Number);

        // 중복 확인
        const set = new Set([...winningNumbers]);

        if (set.size !== winningNumbers.length) {
          throw new Error('[ERROR] 로또 번호는 중복 없이 1부터 45 사이의 숫자여야 합니다.');
        }

        // 번호 수 확인
        if (winningNumbers.length !== 6) {
          throw new Error('[ERROR] 로또 번호는 중복 없이 1부터 45 사이의 6개의 숫자를 입력해야 합니다.');
        }

        // 숫자 범위 확인
        if (winningNumbers.some((number) => !Number.isInteger(number) || number < 0 || number > 45)) {
          throw new Error('[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.');
        }

        return winningNumbers;
      } catch (error) {
        MissionUtils.Console.print(error.message);
      }
    }
  }

  static #validateAmount(amount) {
    const number = Number(amount);
    return Number.isInteger(number) && number > 0 && number % 1000 === 0;
  }
}

export default Input;
