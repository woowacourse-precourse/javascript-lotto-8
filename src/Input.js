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
    // 당첨 번호 입력 받기
    // 모두 중복 없이 1 ~ 45 사이의 숫자로 되어 있는지 확인
    // 당첨 번호 숫자 배열로 리턴
  }

  static #validateAmount(amount) {
    const number = Number(amount);
    return Number.isInteger(number) && number > 0 && number % 1000 === 0;
  }
}

export default Input;
