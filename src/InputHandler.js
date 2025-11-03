import { Console } from "@woowacourse/mission-utils";
import Validator from "./Validator.js";

class InputHandler {
  async readPurchaseAmount() {
    const input = await Console.readLineAsync("구입금액을 입력해 주세요.\n");
    const amount = this.parsePurchaseAmount(input);
    Validator.validatePurchaseAmount(amount);
    return amount;
  }

  parsePurchaseAmount(input) {
    const amount = Number(input);
    Validator.validateNumberFormat(
      amount,
      "[ERROR] 구입 금액은 숫자여야 합니다."
    );
    return amount;
  }

  async readWinningNumbers() {
    Console.print("");
    const input = await Console.readLineAsync("당첨 번호를 입력해 주세요.\n");
    const numbers = this.parseWinningNumbers(input);
    Validator.validateWinningNumbers(numbers);
    return numbers;
  }

  parseWinningNumbers(input) {
    const numberStrings = input.split(",");
    const numbers = numberStrings.map((str) => {
      const trimmed = str.trim();
      const number = Number(trimmed);
      Validator.validateNumberFormat(
        number,
        "[ERROR]: 당첨 번호는 숫자여야 합니다."
      );
      return number;
    });
    return numbers;
  }

  async readBonusNumber(winningNumbers) {
    Console.print("");
    const input = await Console.readLineAsync("보너스 번호를 입력해 주세요.\n");
    const bonusNumber = this.parseBonusNumber(input);
    Validator.validateBonusNumber(bonusNumber, winningNumbers);
    return bonusNumber;
  }

  parseBonusNumber(input) {
    const trimmed = input.trim();
    const number = Number(trimmed);
    Validator.validateNumberFormat(
      number,
      "[ERROR] 보너스 번호는 숫자여야 합니다."
    );
    return number;
  }
}

export default InputHandler;
