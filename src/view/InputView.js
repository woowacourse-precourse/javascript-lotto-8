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
};

export default InputView;
