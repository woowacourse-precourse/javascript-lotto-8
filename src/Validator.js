export default class Validator {
  static validateNotEmpty(purchaseInput) {
    if (!purchaseInput.trim())
      throw new Error("[ERROR] 구매 금액이 비어 있습니다.");
  }

  static validateIsNumber(purchaseInput) {
    if (isNaN(purchaseInput))
      throw new Error("[ERROR] 구매 금액이 숫자가 아닙니다.");
  }

  static validateIsInteger(purchaseInput) {
    if (!Number.isInteger(Number(purchaseInput)))
      throw new Error("[ERROR] 구매 금액이 정수가 아닙니다.");
  }

  static validatePositive(purchaseInput) {
    if (Number(purchaseInput) <= 0)
      throw new Error("[ERROR] 구매 금액이 양수가 아닙니다.");
  }

  static validateThousandUnit(purchaseInput) {
    if (Number(purchaseInput) % 1000 !== 0)
      throw new Error("[ERROR] 구매 금액을 1000원 단위로 입력해주세요.");
  }

  static validateMinimum(purchaseInput) {
    if (Number(purchaseInput) <= 1000)
      throw new Error("[ERROR] 로또를 한장도 살 수 없습니다.");
  }

  static validPurchaseInput(purchaseInput) {
    this.validateNotEmpty(purchaseInput);
    this.validateIsNumber(purchaseInput);
    this.validateIsInteger(purchaseInput);
    this.validatePositive(purchaseInput);
    this.validateThousandUnit(purchaseInput);
    this.validateMinimum(purchaseInput);

    return purchaseInput;
  }

  static validateWinningNumberNotEmpty(winningNumbersInput) {
    const parts = winningNumbersInput.split(",").map((part) => part.trim());
    if (parts.some((part) => part.length === 0))
      throw new Error("[ERROR] 당첨 번호에 비어있는 부분이 있습니다.");
  }

  static validWinningNumbersInput(winningNumbersInput) {}
}
