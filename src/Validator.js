export default class Validator {
  static validPurchaseInput(purchaseInput) {
    if (!purchaseInput.trim())
      throw new Error("[ERROR] 구매 금액이 비어 있습니다.");
  }
}
