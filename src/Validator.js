export default class Validator {
  static validateNotEmpty(purchaseInput) {
    if (!purchaseInput.trim())
      throw new Error("[ERROR] 구매 금액이 비어 있습니다.");
  }

  static validateIsNumber(purchaseInput) {
    if (isNaN(purchaseInput))
      throw new Error("[ERROR] 구매 금액이 숫자가 아닙니다.");
  }

  static validateIsInteger(purchaseInput) {
    if (!Number.isInteger(Number(purchaseInput)))
      throw new Error("[ERROR] 구매 금액이 정수가 아닙니다.");
  }

  static validatePositive(purchaseInput) {
    if (Number(purchaseInput) <= 0)
      throw new Error("[ERROR] 구매 금액이 양수가 아닙니다.");
  }

  static validateThousandUnit(purchaseInput) {
    if (Number(purchaseInput) % 1000 !== 0)
      throw new Error("[ERROR] 구매 금액을 1000원 단위로 입력해주세요.");
  }

  static validateMinimum(purchaseInput) {
    if (Number(purchaseInput) < 1000)
      throw new Error("[ERROR] 로또를 한장도 살 수 없습니다.");
  }

  static validPurchaseInput(purchaseInput) {
    this.validateNotEmpty(purchaseInput);
    this.validateIsNumber(purchaseInput);
    this.validateIsInteger(purchaseInput);
    this.validatePositive(purchaseInput);
    this.validateThousandUnit(purchaseInput);
    this.validateMinimum(purchaseInput);

    return Number(purchaseInput);
  }

  static validateWinningNumberNotEmpty(winningNumbersInput) {
    const parts = winningNumbersInput.split(",").map((part) => part.trim());
    if (parts.some((part) => part.length === 0))
      throw new Error("[ERROR] 당첨 번호에 비어있는 부분이 있습니다.");
    return parts;
  }

  static validateWinningNumberIsNumber(parts) {
    const numbers = parts.map((part) => Number(part));
    if (numbers.some((number) => !Number.isInteger(number)))
      throw new Error("[ERROR] 당첨 번호는 정수여야 합니다.");
    return numbers;
  }

  static validateWinningNumbersCount(numbers) {
    if (numbers.length !== 6)
      throw new Error("[ERROR] 당첨 번호의 개수가 6개가 아닙니다.");
  }

  static validateWinningNumbersRange(numbers) {
    if (numbers.some((number) => number < 1 || number > 45))
      throw new Error("[ERROR] 당첨 번호의 범위가 잘못되었습니다.");
  }

  static validateWinningNumbersNoDuplicate(numbers) {
    if (new Set(numbers).size !== numbers.length)
      throw new Error("[ERROR] 당첨 번호가 중복되어있습니다.");
  }

  static validWinningNumbersInput(winningNumbersInput) {
    const parts = this.validateWinningNumberNotEmpty(winningNumbersInput);
    const numbers = this.validateWinningNumberIsNumber(parts);
    this.validateWinningNumbersCount(numbers);
    this.validateWinningNumbersRange(numbers);
    this.validateWinningNumbersNoDuplicate(numbers);

    return numbers;
  }

  static validateBonusNotEmpty(bonusRaw) {
    if (!bonusRaw.trim())
      throw new Error("[ERROR] 보너스 번호가 비어 있습니다.");
  }

  static validateBonusSingleValue(bonusRaw) {
    if (bonusRaw.includes(","))
      throw new Error("[ERROR] 보너스 번호는 1개만 입력되어야 합니다.");
  }

  static validateBonusIsNumber(bonusRaw) {
    if (isNaN(bonusRaw))
      throw new Error("[ERROR] 보너스 번호는 숫자여야 합니다.");
  }

  static validateBonusIsInteger(bonus) {
    if (!Number.isInteger(bonus))
      throw new Error("[ERROR] 보너스 번호는 정수여야 합니다.");
  }

  static validateBonusRange(bonus) {
    if (bonus < 1 || bonus > 45)
      throw new Error("[ERROR] 보너스 번호의 범위가 잘못되었습니다.");
  }

  static validateBonusNotDuplicate(bonus, winningNumbers) {
    if (winningNumbers.includes(bonus))
      throw new Error("[ERROR] 보너스 번호는 당첨 번호와 중복 될 수 없습니다.");
  }

  static validBonusNumberInput(bonusRaw, winningNumbers) {
    this.validateBonusNotEmpty(bonusRaw);
    this.validateBonusSingleValue(bonusRaw);
    this.validateBonusIsNumber(bonusRaw);

    const bonus = Number(bonusRaw.trim());
    this.validateBonusIsInteger(bonus);
    this.validateBonusRange(bonus);
    this.validateBonusNotDuplicate(bonus, winningNumbers);

    return Number(bonus);
  }
}
