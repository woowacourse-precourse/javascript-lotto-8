const LOTTO_PRICE = 1000;

const Validator = {
  validatePurchaseAmount(input) {
    const amount = Number(input);

    if (input.trim() === '' || isNaN(amount)) {
      throw new Error('[ERROR] 구입 금액은 숫자여야 합니다.');
    }
    if (!Number.isInteger(amount)) {
      throw new Error('[ERROR] 구입 금액은 정수여야 합니다.');
    }
    if (amount <= 0) {
      throw new Error('[ERROR] 구입 금액은 0보다 커야 합니다.');
    }
    if (amount % LOTTO_PRICE !== 0) {
      throw new Error(`[ERROR] 구입 금액은 ${LOTTO_PRICE}원 단위여야 합니다.`);
    }
  },
};

export default Validator;
