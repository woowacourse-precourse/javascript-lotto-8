import {RULES, ERROR_MESSAGES} from '../constants/index.js';

export class Lotto {
    #numbers;

    constructor(numbers) {
        this.#validate(numbers);
        this.#numbers = [...numbers].sort((a, b) => a - b);
    }

    #validate(numbers) {
        if (numbers.length !== RULES.NUMBERS_PER_TICKET) {
            throw new Error(ERROR_MESSAGES.LOTTO_COUNT_INVALID);
        }
        const set = new Set(numbers);
        if (set.size !== numbers.length) {
            throw new Error(ERROR_MESSAGES.NUMBER_DUPLICATED);
        }
        for (const n of numbers) {
            if (!Number.isInteger(n)) {
                throw new Error(ERROR_MESSAGES.NUMBER_NOT_NUMBER);
            }
            if (n < RULES.NUMBER_MIN || n > RULES.NUMBER_MAX) {
                throw new Error(ERROR_MESSAGES.NUMBER_OUT_OF_RANGE);
            }
        }
    }

    getNumbers() {
        return [...this.#numbers];
    }

    countMatches(winningNumbers) {
        const s = new Set(this.#numbers);
        let count = 0;
        for (const n of winningNumbers) {
            if (s.has(n)) {
                count += 1;
            }
        }
        return count;
    }

    hasNumber(n) {
        return this.#numbers.includes(n);
    }
}