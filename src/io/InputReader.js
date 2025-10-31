import { Console } from "@woowacourse/mission-utils";
import Validator from "../validator/Validator.js";

class InputReader {
  #validator;

  constructor() {
    this.#validator = new Validator();
  }

  async readPurchaseAmount() {
    const input = await Console.readLineAsync("구입금액을 입력해 주세요.\n");
    let amount = Number(input);
    try {
      this.#validator.validatePurchaseAmount(amount);
    } catch (error) {
      amount = await this.readPurchaseAmount();
    }
    return amount;
  }

  async readWinNumbers() {
    const input = await Console.readLineAsync("\n당첨 번호를 입력해 주세요.\n");
    let winNumbers;
    try {
      this.#validator.validateWinNumbers(input);
      winNumbers = input;
    } catch (error) {
      winNumbers = await this.readWinNumbers();
    }
    return winNumbers;
  }

  async readBonusNumber(winNumberArray) {
    const input = await Console.readLineAsync("\n보너스 번호를 입력해 주세요.\n");
    let bonusNumber = input;
    try {
      this.#validator.validateBonusNumber(bonusNumber, winNumberArray);
    } catch (error) {
      bonusNumber = await this.readBonusNumber(winNumberArray);
    }
    return bonusNumber;
  }
}

export default InputReader;
