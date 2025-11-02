import { MissionUtils } from '@woowacourse/mission-utils';

class Input {
  static async readPurchaseAmount() {
    while (true) {
      try {
        const amount = await MissionUtils.Console.readLineAsync('구입금액을 입력해 주세요.\n');

        this.#validateAmount(amount);

        return Number(amount);
      } catch (error) {
        MissionUtils.Console.print(error.message);
      }
    }
  }

  static async readWinningNumbers() {
    while (true) {
      try {
        const input = await MissionUtils.Console.readLineAsync('당첨 번호를 입력해 주세요.\n');

        const winningNumbers = this.#parseWinningNumbers(input);

        this.#validateWinningNumbers(winningNumbers);

        return winningNumbers;
      } catch (error) {
        MissionUtils.Console.print(error.message);
      }
    }
  }

  static async readBonusNumber(winningNumbers) {
    while (true) {
      try {
        const input = await MissionUtils.Console.readLineAsync('보너스 번호를 입력해 주세요.\n');

        const bonusNumber = Number(input);

        this.#validateBounusNumber(bonusNumber, winningNumbers);

        return bonusNumber;
      } catch (error) {
        MissionUtils.Console.print(error.message);
      }
    }
  }

  static #parseWinningNumbers(input) {
    return input
      .split(',')
      .map((number) => number.trim())
      .filter(Boolean)
      .map(Number);
  }

  static #validateWinningNumbers(numbers) {
    this.#validateDuplicate(numbers);
    this.#validateNumberLength(numbers);
    this.#validateNumberRange(numbers);
  }

  static #validateBounusNumber(number, winningNumbers) {
    this.#validateBonusNumberRange(number);
    this.#validateBonusNumberDuplicate(number, winningNumbers);
  }

  static #validateNumberLength(numbers) {
    if (numbers.length !== 6) {
      throw new Error('[ERROR] 로또 번호는 중복 없이 1부터 45 사이의 6개의 숫자를 입력해야 합니다.');
    }
  }

  static #validateNumberRange(numbers) {
    if (numbers.some((number) => !Number.isInteger(number) || number < 1 || number > 45)) {
      throw new Error('[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.');
    }
  }

  static #validateDuplicate(numbers) {
    const set = new Set(numbers);
    if (set.size !== numbers.length) {
      throw new Error('[ERROR] 로또 번호는 중복 없이 1부터 45 사이의 숫자여야 합니다.');
    }
  }

  static #validateAmount(amount) {
    const number = Number(amount);
    if (!(Number.isInteger(number) && number > 0 && number % 1000 === 0)) {
      throw new Error('[ERROR] 구입 금액은 1000원 단위로 입력해야 합니다.');
    }
  }

  static #validateBonusNumberRange(number) {
    if (!Number.isInteger(number) || number < 1 || number > 45) {
      throw new Error('[ERROR] 보너스 번호는 1부터 45 사이의 숫자를 입력해야 합니다.');
    }
  }

  static #validateBonusNumberDuplicate(number, winningNumbers) {
    if (winningNumbers.includes(number)) {
      throw new Error('[ERROR] 당첨 번호와 중복되지 않는 1부터 45 사이의 숫자를 입력해야 합니다.');
    }
  }
}

export default Input;
