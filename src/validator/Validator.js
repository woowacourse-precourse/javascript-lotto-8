import { Console } from "@woowacourse/mission-utils";
import { ErrorMessage } from "../error/ErrorMessage.js";

class Validator {
  validatePurchaseAmount(amount) {
    if (isNaN(amount) || amount % 1000 !== 0) {
      Console.print(ErrorMessage.purchaseAmountError);
      throw new Error(ErrorMessage.purchaseAmountError);
    }
  }
}

export default Validator;
