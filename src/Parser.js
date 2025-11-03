class Parser {
  static parsePurchaseAmount(input) {
    const result = parseInt(input, 10);
    if (Number.isNaN(result))
      throw new Error("[ERROR] 구매 금액은 숫자형 문자열이어야 합니다.");
    if (result % 1000 !== 0)
      throw new Error("[ERROR] 구매 금액은 1000원 단위여야 합니다.");
    return result;
  }

  static parseWinningNumbers(input) {
    const splittedInput = input.split(",");
    if (splittedInput.length !== 6)
      throw new Error("[ERROR] 당첨 번호는 6개의 숫자여야 합니다.");
    const result = splittedInput.map((num) => {
      const elem = parseInt(num, 10);
      if (Number.isNaN(elem))
        throw new Error(
          "[ERROR] 당첨 번호는 숫자와 쉼표(,)로만 이루어진 문자열이어야 합니다.",
        );
      if (elem < 1 || elem > 45)
        throw new Error("[ERROR] 당첨 번호는 1~45 범위 내의 숫자여야 합니다.");
      return elem;
    });
    return result;
  }

  static parseBonusNumber(input) {
    const result = parseInt(input, 10);
    if (Number.isNaN(result))
      throw new Error("[ERROR] 보너스 번호는 숫자형 문자열이어야 합니다.");
    if (result < 1 || result > 45)
      throw new Error("[ERROR] 보너스 번호는 1~45 범위 내의 숫자여야 합니다.");
    return result;
  }
}

export default Parser;
