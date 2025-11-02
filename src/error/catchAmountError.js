import { validateNumber } from "../utils/validateNumber.js";

export function catchAmountError(inputs) {
  const amount = Number(inputs.trim());

  validateNumber("구입 금액", amount);

  if (amount % 1000 !== 0) {
    throw new Error("[ERROR] 구입 금액은 1,000원으로 나누어 떨어져야합니다. ");
  }
}
