import { Console } from '@woowacourse/mission-utils';
import Validation from '../utils/validation.js';

class InputView {
  static async #readAndValidate(prompt, validator, parser) {
    try {
      const input = await Console.readLineAsync(prompt);
      const parsedValue = parser(input);
      validator(parsedValue);
      return parsedValue;
    } catch (error) {
      Console.print(error.message);
      return this.#readAndValidate(prompt, validator, parser);
    }
  }

  // 구매 금액 입력 받기
  static async readPurchaseAmount() {
    return this.#readAndValidate(
      '구입금액을 입력해 주세요.\n',
      Validation.validatePurchaseAmount.bind(Validation),
      (input) => Number(input.trim())
    );
  }

  // 당첨 번호 입력 처리
  static #parseWinningNumbers(input) {
    const rawNumbers = input.split(',').map(s => s.trim());
    const numbers = rawNumbers.map(s => Number(s));
    return numbers;
  }

  static async readWinningNumbers() {
    return this.#readAndValidate(
      '\n당첨 번호를 입력해 주세요.\n',
      Validation.validateLottoNumbers.bind(Validation),
      this.#parseWinningNumbers
    );
  }

  // 보너스 번호 입력 처리
  static #validateBonus(bonus, winningNumbers) {
    Validation.validateBonusNumber(bonus, winningNumbers);
  }

  static async readBonusNumber(winningNumbers) {
    const validator = (bonus) => this.#validateBonus(bonus, winningNumbers);

    return this.#readAndValidate(
      '\n보너스 번호를 입력해 주세요.\n',
      validator,
      (input) => Number(input.trim())
    );
  }
}

export default InputView;