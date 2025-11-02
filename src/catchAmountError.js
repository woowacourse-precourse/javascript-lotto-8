export function catchAmountError(inputs) {
  const amount = Number(inputs.trim());

  if (!Number.isInteger(amount)) {
    throw new Error("[ERROR] 구입 금액은 숫자를 입력하세요. ");
  } else if (amount < 0) {
    throw new Error("[ERROR] 구입 금액은 양수로 입력하세요. ");
  } else if (amount % 1000 !== 0) {
    throw new Error("[ERROR] 구입 금액은 1,000원으로 나누어 떨어져야합니다. ");
  }
}
