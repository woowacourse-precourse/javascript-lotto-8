import { Console } from "@woowacourse/mission-utils";
import Validator from "../validator/Validator.js";

class InputReader {
  #validator;

  constructor() {
    this.#validator = new Validator();
  }

  async readPurchaseAmount() {
    const input = await Console.readLineAsync("구입금액을 입력해 주세요.\n");
    this.#validator.validatePurchaseAmount(input);
    return input;
  }
}

export default InputReader;
