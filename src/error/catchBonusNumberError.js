import { validateRange } from "../utils/validateRange.js";

export function catchBonusNumberError(input) {
  const bonus = Number(input.trim());
  validateRange(bonus);
}
