import { ErrorMessage } from "../error/ErrorMessage.js";

class Validator {
  validatePurchaseAmount(amount) {
    if (amount % 1000 !== 0) throw Error(ErrorMessage.purchaseAmountError);
  }
}

export default Validator;
