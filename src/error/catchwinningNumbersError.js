import { validateRange } from "../utils/validateRange.js";
import { validateUnique } from "../utils/validateUnique.js";

export function catchwinningNumbersError(inputs) {
  const numbers = inputs.split(",").map((number) => Number(number.trim()));

  if (numbers.length !== 6) {
    throw new Error("[ERROR] 당첨 번호는 6개 입력해주세요");
  }
  numbers.map((number) => {
    validateRange(number);
  });
  validateUnique(numbers);
}
