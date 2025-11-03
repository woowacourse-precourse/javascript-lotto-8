import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    try {
      const purchaseAmount = await this.readPurchaseAmount();
      const winningNumbers = await this.readWinningNumbers();
      const bonusNumber = await this.readBonusNumber(winningNumbers);
    } catch (error) {
      Console.print(error.message);
    }
  }

  async readPurchaseAmount() {
    const input = await Console.readLineAsync("구입금액을 입력해 주세요\n");
    const amount = this.parsePurchaseAmount(input);
    this.validatePurchaseAmount(amount);
    return amount;
  }

  parsePurchaseAmount(input) {
    const amount = Number(input);
    if (isNaN(amount)) {
      throw new Error("[ERROR] 구입 금액은 숫자여야 합니다.");
    }
    return amount;
  }

  validatePurchaseAmount(amount) {
    if (amount < 1000) {
      throw new Error("[ERROR] 구입 금액은 1,000원 이상이어야 합니다.");
    }
    if (amount % 1000 !== 0) {
      throw new Error("[ERROR] 구입 금액은 1,000원 단위여야 합니다.");
    }
  }

  async readWinningNumbers() {
    const input = await Console.readLineAsync("당첨 번호를 입력해 주세요.\n");
    const numbers = this.parseWinningNumbers(input);
    this.validateWinningNumbers(numbers);
    return numbers;
  }

  parseWinningNumbers(input) {
    const numberStrings = input.split(",");
    const numbers = numberStrings.map((str) => {
      const trimmed = str.trim();
      const number = Number(trimmed);
      this.validateWinningNumber(number);
      return number;
    });
    return numbers;
  }

  validateWinningNumber(number) {
    if (isNaN(number)) {
      throw new Error("[ERROR] 당첨 번호는 숫자여야 합니다.");
    }
  }

  validateWinningNumbers(numbers) {
    this.validateWinningNumbersCount(numbers);
    this.validateWinningNumbersRange(numbers);
    this.validateWinningNumbersDuplicate(numbers);
  }

  validateWinningNumbersCount(numbers) {
    if (numbers.length !== 6) {
      throw new Error("[ERROR] 당첨 번호는 6개여야 합니다.");
    }
  }

  validateWinningNumbersRange(numbers) {
    numbers.forEach((number) => {
      if (number < 1 || number > 45) {
        throw new Error("[ERROR] 당첨 번호는 1부터 45 사이의 숫자여야 합니다.");
      }
    });
  }

  validateWinningNumbersDuplicate(numbers) {
    const uniqueNumbers = new Set(numbers);
    if (uniqueNumbers.size !== numbers.length) {
      throw new Error("[ERROR] 당첨 번호는 중복될 수 없습니다.");
    }
  }

  async readBonusNumber(winningNumbers) {
    const input = await Console.readLineAsync("보너스 번호를 입력해 주세요.\n");
    const bonusNumber = this.parseBonusNumber(input);
    this.validateBonusNumber(bonusNumber, winningNumbers);
    return bonusNumber;
  }

  parseBonusNumber(input) {
    const trimmed = input.trim();
    const number = Number(trimmed);
    this.validateBonusNumberFormat(number);
    return number;
  }

  validateBonusNumberFormat(number) {
    if (isNaN(number)) {
      throw new Error("[ERROR] 보너스 번호는 숫자여야 합니다.");
    }
  }

  validateBonusNumber(bonusNumber, winningNumbers) {
    this.validateBonusNumberRange(bonusNumber);
    this.validateBonusNumberDuplicate(bonusNumber, winningNumbers);
  }

  validateBonusNumberRange(bonusNumber) {
    if (bonusNumber < 1 || bonusNumber > 45) {
      throw new Error("[ERROR] 보너스 번호는 1부터 45 사이의 숫자여야 합니다.");
    }
  }

  validateBonusNumberDuplicate(bonusNumber, winningNumbers) {
    if (winningNumbers.includes(bonusNumber)) {
      throw new Error("[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.");
    }
  }
}

export default App;
