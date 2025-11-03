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

  static displayWinningResult(winningResult, earningRate) {
    Console.print("\n당첨 통계\n---");
    Console.print(`3개 일치 (5,000원) - ${winningResult[3]}개`);
    Console.print(`4개 일치 (50,000원) - ${winningResult[4]}개`);
    Console.print(`5개 일치 (1,500,000원) - ${winningResult[5]}개`);
    Console.print(
      `5개 일치, 보너스 볼 일치 (30,000,000원) - ${winningResult["5+bonus"]}개`,
    );
    Console.print(`6개 일치 (2,000,000,000원) - ${winningResult[6]}개`);
    Console.print(`총 수익률은 ${earningRate}%입니다.`);
  }

  static displayErrorMessage(message) {
    Console.print(`[ERROR] ${message}`);
  }
}

export default IOService;
