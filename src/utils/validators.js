import { ERROR_MESSAGES, RULES } from '../constants/index.js';

export const parseWinningNumbers = (input) => {
    const tokens = input.split(',').map((t) => t.trim());

    if (tokens.length !== RULES.NUMBERS_PER_TICKET) {
        throw new Error(ERROR_MESSAGES.WINNING_COUNT_INVALID);
    }

    if (tokens.some((t) => t === '')) {
        throw new Error(ERROR_MESSAGES.NUMBER_EMPTY_TOKEN);
    }

    const numbers = tokens.map((t) => {
        const n = Number(t);
        if (Number.isNaN(n) || !Number.isInteger(n)) {
            throw new Error(ERROR_MESSAGES.NUMBER_NOT_NUMBER);
        }
        return n;
    });

    if (numbers.some((n) => n < RULES.NUMBER_MIN || n > RULES.NUMBER_MAX)) {
        throw new Error(ERROR_MESSAGES.NUMBER_OUT_OF_RANGE);
    }

    const set = new Set(numbers);
    if (set.size !== numbers.length) {
        throw new Error(ERROR_MESSAGES.NUMBER_DUPLICATED);
    }

    return numbers;
};

export const validateBonusNumber = (input, winningNumbers) => {
    const trimmed = input.trim();

    if (trimmed === '') {
        throw new Error(ERROR_MESSAGES.BONUS_NOT_NUMBER);
    }

    const n = Number(trimmed);
    if (Number.isNaN(n) || !Number.isInteger(n)) {
        throw new Error(ERROR_MESSAGES.BONUS_NOT_NUMBER);
    }

    if (n < RULES.NUMBER_MIN || n > RULES.NUMBER_MAX) {
        throw new Error(ERROR_MESSAGES.BONUS_OUT_OF_RANGE);
    }

    if (winningNumbers.includes(n)) {
        throw new Error(ERROR_MESSAGES.BONUS_DUPLICATED_WITH_WINNING);
    }

    return n;
};