import { Console } from "@woowacourse/mission-utils";
import {
  LOTTO_COUNT,
  LOTTO_MAX,
  LOTTO_MIN,
  LOTTO_PRICE,
  NUMBER_REGEX,
} from "./constants/constants.js";
import { ERROR_MESSAGES, INPUT_MESSAGES } from "./constants/messages.js";
import { printNewLine } from "./utils/output.js";

class InputHandler {
  async readPurchaseAmount() {
    while (true) {
      const input = await Console.readLineAsync(INPUT_MESSAGES.PURCHASE_AMOUNT);
      try {
        return this.#parsePurchaseAmount(input);
      } catch (error) {
        Console.print(error.message);
      }
    }
  }

  #trimInput(input) {
    return (input ?? "").trim();
  }

  #parseNumber(input, errorMessage = ERROR_MESSAGES.LOTTO_NUMBER_OUT_OF_RANGE) {
    if (!NUMBER_REGEX.test(input)) {
      throw new Error(errorMessage);
    }
    return Number(input);
  }

  #parsePurchaseAmount(input) {
    const trimmedInput = this.#trimInput(input);
    const amount = this.#parseNumber(
      trimmedInput,
      ERROR_MESSAGES.PURCHASE_AMOUNT_NOT_NUMBER
    );

    if (amount < LOTTO_PRICE) {
      throw new Error(ERROR_MESSAGES.PURCHASE_AMOUNT_TOO_LOW);
    }
    if (amount % LOTTO_PRICE !== 0) {
      throw new Error(ERROR_MESSAGES.PURCHASE_AMOUNT_NOT_DIVISIBLE);
    }
    return amount;
  }

  async readWinningNumbers() {
    printNewLine();
    while (true) {
      const input = await Console.readLineAsync(INPUT_MESSAGES.WINNING_NUMBERS);
      try {
        return this.#parseWinningNumbers(input);
      } catch (error) {
        Console.print(error.message);
      }
    }
  }

  #parseWinningNumbers(input) {
    const trimmedInput = this.#trimInput(input);
    const parts = trimmedInput.split(",").map((value) => value.trim());
    if (parts.length !== LOTTO_COUNT) {
      throw new Error(ERROR_MESSAGES.WINNING_NUMBERS_COUNT_INVALID);
    }

    const numbers = parts.map((numberString) =>
      this.#parseNumber(numberString)
    );
    this.#validateLottoNumbers(numbers);

    const unique = new Set(numbers);
    if (unique.size !== LOTTO_COUNT) {
      throw new Error(ERROR_MESSAGES.WINNING_NUMBERS_DUPLICATE);
    }
    return numbers;
  }

  #validateLottoNumbers(numbers) {
    if (
      !numbers.every(
        (number) =>
          Number.isInteger(number) && number >= LOTTO_MIN && number <= LOTTO_MAX
      )
    ) {
      throw new Error(ERROR_MESSAGES.LOTTO_NUMBER_OUT_OF_RANGE);
    }
  }

  async readBonusNumber(winningNumbers) {
    printNewLine();
    while (true) {
      const input = await Console.readLineAsync(INPUT_MESSAGES.BONUS_NUMBER);
      try {
        return this.#parseBonusNumber(input, winningNumbers);
      } catch (error) {
        Console.print(error.message);
      }
    }
  }

  #parseBonusNumber(input, winningNumbers) {
    const trimmedInput = this.#trimInput(input);
    const bonus = this.#parseNumber(trimmedInput);
    this.#validateLottoNumbers([bonus]);

    if (winningNumbers.includes(bonus)) {
      throw new Error(ERROR_MESSAGES.BONUS_NUMBER_DUPLICATE);
    }
    return bonus;
  }
}

export default InputHandler;
