export const LOTTO_PRICE = 1000;
const ERROR_PREFIX = "[ERROR]";

const ERROR_MESSAGES = {
  INVALID_AMOUNT_UNIT: `${ERROR_PREFIX} 구입금액은 ${LOTTO_PRICE}원 단위로 입력해야 합니다.`,
  INVALID_AMOUNT_TYPE: `${ERROR_PREFIX} 구입금액은 숫자(자연수)로 입력해야 합니다.`,
  INVALID_AMOUNT_MIN: `${ERROR_PREFIX} 구입금액은 ${LOTTO_PRICE}원 이상이어야 합니다.`,
};

class InputValidator {
  #cnt;

  constructor(s) {
    const price = Number(s);
    this.#validate(price);
    this.#cnt = price / LOTTO_PRICE;
  }

  #validate(n) {
    if (isNaN(n) || !Number.isInteger(n))
      throw new Error(ERROR_MESSAGES.INVALID_AMOUNT_TYPE);
    if (n < LOTTO_PRICE) throw new Error(ERROR_MESSAGES.INVALID_AMOUNT_MIN);
    if (n % LOTTO_PRICE !== 0)
      throw new Error(ERROR_MESSAGES.INVALID_AMOUNT_UNIT);
  }

  getCount() {
    return this.#cnt;
  }
}

export default InputValidator;
