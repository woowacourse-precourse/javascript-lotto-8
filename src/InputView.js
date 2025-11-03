import { Console } from "@woowacourse/mission-utils";

class InputView {
  static async readPurchaseAmount() {
    return await Console.readLineAsync("구입금액을 입력해 주세요.\n");
  }

  static async readWinningNumbers() {
    const input = await Console.readLineAsync("\n당첨 번호를 입력해 주세요.\n");
    return input.split(",").map((num) => Number(num.trim()));
  }

  static async readBonusNumber() {
    const input = await Console.readLineAsync(
      "\n보너스 번호를 입력해 주세요.\n"
    );
    return Number(input);
  }
}

export default InputView;
