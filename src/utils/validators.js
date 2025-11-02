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
