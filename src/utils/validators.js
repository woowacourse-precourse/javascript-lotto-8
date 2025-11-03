import {ERROR_MESSAGES, RULES} from '../constants/index.js';

export const validatePurchaseAmount = (input) => {
    const trimmed = String(input).trim();

    if (trimmed === '') {
        throw new Error(ERROR_MESSAGES.AMOUNT_NOT_NUMBER);
    }

    const n = Number(trimmed);
    if (Number.isNaN(n)) {
        throw new Error(ERROR_MESSAGES.AMOUNT_NOT_NUMBER);
    }
    if (!Number.isInteger(n)) {
        throw new Error(ERROR_MESSAGES.AMOUNT_NOT_INTEGER);
    }
    if (n <= 0) {
        throw new Error(ERROR_MESSAGES.AMOUNT_NOT_POSITIVE);
    }
    if (n % RULES.PRICE_PER_TICKET !== 0) {
        throw new Error(ERROR_MESSAGES.AMOUNT_NOT_THOUSANDS);
    }
    return n;
};

export const parseWinningNumbers = (input) => {
    const tokens = String(input).split(',').map((t) => t.trim());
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
        if (n < RULES.NUMBER_MIN || n > RULES.NUMBER_MAX) {
            throw new Error(ERROR_MESSAGES.NUMBER_OUT_OF_RANGE);
        }
        return n;
    });
    const dup = new Set(numbers).size !== numbers.length;
    if (dup) {
        throw new Error(ERROR_MESSAGES.NUMBER_DUPLICATED);
    }
    return numbers
};

export const validateBonusNumber = (input, winningNumbers) => {
    const trimmed = String(input).trim();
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