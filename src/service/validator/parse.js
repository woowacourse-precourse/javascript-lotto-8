import {
  ensure,
  ensureArray,
  ensureLength6,
  ensureNoDup,
  ensureEachInRange,
} from "./ensure.js";

export function validateLottoNumbers(numbers) {
  ensureArray(numbers);
  ensureLength6(numbers);
  ensureNoDup(numbers);
  ensureEachInRange(numbers);
}

export function parseWinning(raw) {
  ensure(typeof raw === "string", "당첨 번호 입력이 비었습니다.");
  const parts = raw.split(",").map(s => s.trim()).filter(Boolean);
  ensure(parts.length === 6, "당첨 번호는 쉼표 기준 6개여야 합니다.");

  const nums = parts.map(v => {
    const n = Number(v);
    ensure(Number.isInteger(n), "[ERROR] 로또 번호는 정수여야 합니다.");
    return n;
  });

  ensureNoDup(nums);
  ensureEachInRange(nums);
  return nums;
}

export function parseBonus(raw, winning) {
  ensure(typeof raw === "string", "보너스 번호 입력이 비었습니다.");
  const n = Number(raw.trim());
  ensure(Number.isInteger(n), "[ERROR] 보너스 번호는 정수여야 합니다.");
  ensure(n >= 1 && n <= 45, "[ERROR] 보너스 번호는 1부터 45 사이여야 합니다.");
  ensure(!new Set(winning).has(n), "보너스 번호는 당첨 번호와 중복될 수 없습니다.");
  return n;
}

export function parseAmount(raw) {
  ensure(typeof raw === "string", "구입 금액 입력이 비었습니다.");
  const n = Number(raw.trim());
  ensure(Number.isInteger(n), "정수 형식이 아닙니다.");
  ensure(n > 0, "구입 금액은 1,000원 이상이어야 합니다.");
  ensure(n % 1000 === 0, "구입 금액은 1,000원 단위여야 합니다.");
  return n;
}