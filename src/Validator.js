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

  static validPurchaseInput(purchaseInput) {
    this.validateNotEmpty(purchaseInput);
    this.validateIsNumber(purchaseInput);
    this.validateIsInteger(purchaseInput);
    this.validatePositive(purchaseInput);

    return purchaseInput;
  }
}
