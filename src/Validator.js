export default class Validator {
  static validateNotEmpty(purchaseInput) {
    if (!purchaseInput.trim())
      throw new Error("[ERROR] 구매 금액이 비어 있습니다.");
  }

  static validateIsNumber(purchaseInput) {
    if (isNaN(purchaseInput))
      throw new Error("[ERROR] 구매 금액이 숫자가 아닙니다.");
  }

  static validPurchaseInput(purchaseInput) {
    this.validateNotEmpty(purchaseInput);
    this.validateIsNumber(purchaseInput);

    return purchaseInput;
  }
}
