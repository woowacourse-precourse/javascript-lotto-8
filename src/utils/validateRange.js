import { validateNumber } from "./validateNumber.js";

export function validateRange(input) {
  validateNumber("로또 번호", input);

  if (input > 45) {
    throw new Error("[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.");
  }
}
