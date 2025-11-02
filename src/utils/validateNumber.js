export function validateNumber(string, input) {
  if (Number.isNaN(input) || !Number.isFinite(input)) {
    throw new Error(`[ERROR] ${string}은/는 숫자를 입력하세요. `);
  }
  if (!Number.isInteger(input)) {
    throw new Error(`[ERROR] ${string}은/는 정수로 입력하세요.`);
  }
  if (input == 0) {
    throw new Error(`[ERROR] ${string}를 입력하세요.`);
  }
  if (input < 0) {
    throw new Error(`[ERROR] ${string}은/는 양수로 입력하세요.`);
  }
}
