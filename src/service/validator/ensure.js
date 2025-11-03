// 공통 보조: 조건이 거짓이면 에러
export function ensure(condition, message) {
  if (!condition) throw new Error(message);
}

// 숫자 정수/범위 검증(1~45)
export function ensureValidNumber(n) {
  ensure(Number.isInteger(n), "[ERROR] 로또 번호는 정수여야 합니다.");
  ensure(n >= 1 && n <= 45, "[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.");
}

// 배열 타입 검증
export function ensureArray(arr) {
  ensure(Array.isArray(arr), "로또 번호 배열이 유효하지 않습니다.");
}

// 길이=6 검증
export function ensureLength6(arr) {
  ensure(arr.length === 6, "[ERROR] 로또 번호는 6개여야 합니다.");
}

// 중복 없음 검증
export function ensureNoDup(arr) {
  const set = new Set(arr);
  ensure(set.size === 6, "[ERROR] 로또 번호에 중복이 있습니다.");
}

// 각 원소 범위/정수 검증
export function ensureEachInRange(arr) {
  for (const n of arr) ensureValidNumber(n);
}