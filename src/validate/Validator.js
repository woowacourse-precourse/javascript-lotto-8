import { lottoError } from "./LottoError.js";

function isBlank(str) {
  return String(str).trim().length === 0;
}

export function parseAmount(input) {
  if (
    input === undefined ||
    input === null ||
    isBlank(input)
  ) {
    throw lottoError("값을 입력해 주세요."); // [ERROR] 값…
  }
  const n = Number(input);
  if (!Number.isFinite(n)) {
    throw lottoError("구입 금액은 숫자여야 합니다.");
  }
  return n;
}

export function validateAmount(amount) {
  if (amount <= 0)
    throw lottoError(
      "구입 금액은 1,000원 이상이어야 합니다."
    );
  if (amount % 1000 !== 0)
    throw lottoError(
      "구입 금액은 1,000원 단위로 입력해야 합니다."
    );
}

export function parseWinningInput(input) {
  if (
    input === undefined ||
    input === null ||
    isBlank(input)
  ) {
    throw lottoError("값을 입력해 주세요.");
  }
  const parts = String(input)
    .split(",")
    .map((s) => s.trim());
  if (parts.length !== 6)
    throw lottoError(
      "당첨 번호는 쉼표(,)로 구분된 6개여야 합니다."
    );

  if (parts.some((p) => p === "")) {
    throw lottoError("값을 입력해 주세요.");
  }

  const nums = parts.map((p) => Number(p));
  if (nums.some((n) => !Number.isFinite(n))) {
    throw lottoError("당첨 번호는 숫자여야 합니다.");
  }
  return nums;
}

export function parseBonusInput(input) {
  if (
    input === undefined ||
    input === null ||
    isBlank(input)
  ) {
    throw lottoError("값을 입력해 주세요.");
  }
  const n = Number(input);
  if (!Number.isFinite(n))
    throw lottoError("보너스 번호는 숫자여야 합니다.");
  return n;
}

export function validateNumbersArray(nums, label = "번호") {
  if (!Array.isArray(nums))
    throw lottoError(`${label}는 배열이어야 합니다.`);
  if (nums.length !== 6)
    throw lottoError(`${label}는 6개여야 합니다.`);
  for (let i = 0; i < nums.length; i++) {
    const n = nums[i];
    if (!Number.isInteger(n))
      throw lottoError(`${label}는 정수여야 합니다.`);
    if (n < 1 || n > 45)
      throw lottoError(
        `${label}는 1부터 45 사이의 숫자여야 합니다.`
      );
  }
  const set = new Set(nums);
  if (set.size !== nums.length)
    throw lottoError(`${label}는 중복이 될 수 없습니다.`);
}

export function validateBonus(bonus, winningNumbers) {
  if (!Number.isInteger(bonus))
    throw lottoError("보너스 번호는 정수여야 합니다.");
  if (bonus < 1 || bonus > 45)
    throw lottoError(
      "보너스 번호는 1부터 45 사이여야 합니다."
    );
  if (winningNumbers.includes(bonus)) {
    throw lottoError(
      "보너스 번호는 당첨 번호와 중복될 수 없습니다."
    );
  }
}
