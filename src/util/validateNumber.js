export function validateNumber(input) {
  // 소수점 입력을 대비해서 수정
  if (Number.isNaN(input) || !Number.isFinite(input)) {
    throw new Error("[ERROR] 구입 금액은 숫자를 입력하세요. ");
  }
  if (!Number.isInteger(input)) {
    throw new Error("[ERROR] 구입할 금액은 정수로 입력하세요.");
  }
  if (input == 0) {
    throw new Error("[ERROR] 구입할 금액을 입력하세요.");
  } else if (input < 0) {
    throw new Error("[ERROR] 구입 금액은 양수로 입력하세요. ");
  }
}
