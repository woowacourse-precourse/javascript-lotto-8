import {ERROR_MESSAGES, RULES} from '../constants/index.js';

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
