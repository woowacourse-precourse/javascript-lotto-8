const ERROR_PREFIX = "[ERROR]";

export const validatePurchaseAmount = (input) => {
    const PURCHASE_AMOUNT = Number(input);

    if (isNaN(PURCHASE_AMOUNT) || PURCHASE_AMOUNT <= 0 || PURCHASE_AMOUNT % 1000 !== 0) {
        throw new Error(`${ERROR_PREFIX} 구입 금액은 1000원 단위의 양의 정수여야 합니다.`);
    }
}