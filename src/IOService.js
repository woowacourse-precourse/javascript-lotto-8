import { Console } from "@woowacourse/mission-utils";

class IOService {
  static async getPurchaseAmountInput() {
    //TODO: 상수화 필요
    const purchaseAmountInput =
      await Console.readLineAsync("구입금액을 입력해 주세요.\n");
    return purchaseAmountInput;
  }

  static displayBoughtLottos(boughtLottos) {
    Console.print(`${boughtLottos.length}개를 구매했습니다.`);
    boughtLottos.forEach((lotto) => {
      Console.print(`[${lotto.getNumbers().join(", ")}]`);
    });
  }

  // 당첨 번호 입력 받기
  static async getWinningNumbersInput() {
    const winningNumbersInput =
      await Console.readLineAsync("당첨 번호를 입력해 주세요.\n");
    return winningNumbersInput;
  }

  static async getBonusNumberInput() {
    const bonusNumberInput =
      await Console.readLineAsync("보너스 번호를 입력해 주세요.\n");
    return bonusNumberInput;
  }
}

export default IOService;
