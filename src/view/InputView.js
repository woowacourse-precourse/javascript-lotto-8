import { Console } from "@woowacourse/mission-utils";
import Validator from "../util/Validator.js";

const InputView = {
  async readPurchaseAmount() {
    const purchaseAmount = await Console.readLineAsync(
      "구입금액을 입력해 주세요.\n"
    );

    Validator.validatePurchaseAmount(purchaseAmount);

    return Number(purchaseAmount);
  },

  async readWinningNumbers() {
    const inputNumbers = await Console.readLineAsync(
      "당첨 번호를 입력해 주세요.\n"
    );

    const numbers = inputNumbers.split(",");
    const winningNumbers = numbers.map((num) => Number(num.trim()));

    Validator.validateWinningNumbers(winningNumbers);

    return winningNumbers;
  },

  async readBonusNumber() {
    const bonusNumber = await Console.readLineAsync(
      "보너스 번호를 입력해 주세요.\n"
    );

    Validator.validateBonusNumber(bonusNumber);

    return Number(bonusNumber);
  },
};

export default InputView;
