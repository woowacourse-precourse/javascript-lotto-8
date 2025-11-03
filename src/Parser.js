const ERROR_MESSAGES = {
  PURCHASE_AMOUNT_NOT_NUMBER: "[ERROR] 구매 금액은 숫자형 문자열이어야 합니다.",
  PURCHASE_AMOUNT_NOT_MULTIPLE_OF_1000:
    "[ERROR] 구매 금액은 1000원 단위여야 합니다.",
  WINNING_NUMBERS_NOT_SIX: "[ERROR] 당첨 번호는 6개의 숫자여야 합니다.",
  WINNING_NUMBERS_INVALID_FORMAT:
    "[ERROR] 당첨 번호는 숫자와 쉼표(,)로만 이루어진 문자열이어야 합니다.",
  WINNING_NUMBERS_OUT_OF_RANGE:
    "[ERROR] 당첨 번호는 1~45 범위 내의 숫자여야 합니다.",
  BONUS_NUMBER_NOT_NUMBER: "[ERROR] 보너스 번호는 숫자형 문자열이어야 합니다.",
  BONUS_NUMBER_OUT_OF_RANGE:
    "[ERROR] 보너스 번호는 1~45 범위 내의 숫자여야 합니다.",
};

class Parser {
  static parsePurchaseAmount(input) {
    const result = parseInt(input, 10);
    if (Number.isNaN(result))
      throw new Error(ERROR_MESSAGES.PURCHASE_AMOUNT_NOT_NUMBER);
    if (result % 1000 !== 0)
      throw new Error(ERROR_MESSAGES.PURCHASE_AMOUNT_NOT_MULTIPLE_OF_1000);
    return result;
  }

  static parseWinningNumbers(input) {
    const splittedInput = input.split(",");
    if (splittedInput.length !== 6)
      throw new Error(ERROR_MESSAGES.WINNING_NUMBERS_NOT_SIX);
    const result = splittedInput.map((num) => {
      const elem = parseInt(num, 10);
      if (Number.isNaN(elem))
        throw new Error(ERROR_MESSAGES.WINNING_NUMBERS_INVALID_FORMAT);
      if (elem < 1 || elem > 45)
        throw new Error(ERROR_MESSAGES.WINNING_NUMBERS_OUT_OF_RANGE);
      return elem;
    });
    return result;
  }

  static parseBonusNumber(input) {
    const result = parseInt(input, 10);
    if (Number.isNaN(result))
      throw new Error(ERROR_MESSAGES.BONUS_NUMBER_NOT_NUMBER);
    if (result < 1 || result > 45)
      throw new Error(ERROR_MESSAGES.BONUS_NUMBER_OUT_OF_RANGE);
    return result;
  }
}

export default Parser;
