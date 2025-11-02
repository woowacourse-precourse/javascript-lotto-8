import {ERROR_MESSAGES, RULES} from '../constants/index.js';

const toStrictInteger = (token, numberErrorMessage) => {
    const n = Number(token);
    if (Number.isNaN(n) || !Number.isInteger(n)) {
        throw new Error(numberErrorMessage);
    }
    return n;
};

const assertInRange = (n, rangeErrorMessage) => {
    if (n < RULES.NUMBER_MIN || n > RULES.NUMBER_MAX) {
        throw new Error(rangeErrorMessage);
    }
};

const assertNoDuplicate = (arr) => {
    const set = new Set(arr);
    if (set.size !== arr.length) {
        throw new Error(ERROR_MESSAGES.NUMBER_DUPLICATED);
    }
};

export const validatePurchaseAmount = (input) => {
    const trimmed = input.trim();
    if (trimmed === '') {
        throw new Error(ERROR_MESSAGES.AMOUNT_NOT_NUMBER);
    }

    const amount = Number(trimmed);
    if (Number.isNaN(amount)) {
        throw new Error(ERROR_MESSAGES.AMOUNT_NOT_NUMBER);
    }
    if (!Number.isInteger(amount)) {
        throw new Error(ERROR_MESSAGES.AMOUNT_NOT_INTEGER);
    }
    if (amount <= 0) {
        throw new Error(ERROR_MESSAGES.AMOUNT_NOT_POSITIVE);
    }
    if (amount % RULES.PRICE_PER_TICKET !== 0) {
        throw new Error(ERROR_MESSAGES.AMOUNT_NOT_THOUSANDS);
    }

    return amount;
};

export const parseWinningNumbers = (input) => {
    const tokens = input.split(',').map((t) => t.trim());
    if (tokens.length !== RULES.NUMBERS_PER_TICKET) {
        throw new Error(ERROR_MESSAGES.WINNING_COUNT_INVALID);
    }
    if (tokens.some((t) => t === '')) {
        throw new Error(ERROR_MESSAGES.NUMBER_EMPTY_TOKEN);
    }
    const numbers = tokens.map((t) => {
        const n = toStrictInteger(t, ERROR_MESSAGES.NUMBER_NOT_NUMBER);
        assertInRange(n, ERROR_MESSAGES.NUMBER_OUT_OF_RANGE);
        return n;
    });
    assertNoDuplicate(numbers);
    return numbers;
};

export const validateBonusNumber = (input, winningNumbers) => {
    const trimmed = input.trim();
    if (trimmed === '') {
        throw new Error(ERROR_MESSAGES.BONUS_NOT_NUMBER);
    }
    const n = toStrictInteger(trimmed, ERROR_MESSAGES.BONUS_NOT_NUMBER);
    assertInRange(n, ERROR_MESSAGES.BONUS_OUT_OF_RANGE);
    if (winningNumbers.includes(n)) {
        throw new Error(ERROR_MESSAGES.BONUS_DUPLICATED_WITH_WINNING);
    }
    return n;
};