import { Console } from "@woowacourse/mission-utils";
import { ErrorMessage } from "../error/ErrorMessage.js";

class Validator {
  validatePurchaseAmount(amount) {
    if (isNaN(amount) || amount % 1000 !== 0) {
      Console.print(ErrorMessage.purchaseAmountError);
      throw new Error(ErrorMessage.purchaseAmountError);
    }
  }

  validateWinNumbers(winNumbers) {
    const parts = winNumbers.split(",").map((num) => Number(num.trim()));

    if (parts.length !== 6) {
      Console.print(ErrorMessage.winNumbersInvalidateError);
      throw new Error(ErrorMessage.winNumbersInvalidateError);
    }
    if (parts.some((n) => !Number.isInteger(n) || n < 1 || n > 45)) {
      Console.print(ErrorMessage.winNumbersInvalidateError);
      throw new Error(ErrorMessage.winNumbersInvalidateError);
    }
    if (parts.length !== new Set(parts).size) {
      Console.print(ErrorMessage.winNumbersInvalidateError);
      throw new Error(ErrorMessage.winNumbersInvalidateError);
    }
  }

  validateBonusNumber(bonusNum, winNumberArray) {
    if (bonusNum < 1 || bonusNum > 45 || winNumberArray.includes(bonusNum)) {
      Console.print(ErrorMessage.bonusNumberInvalidateError);
      throw new Error(ErrorMessage.bonusNumberInvalidateError);
    }
  }
}

export default Validator;
