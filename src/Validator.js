import {ERROR, RANGE} from "./constants.js";

export const Validator = {
    validatePurchaseAmount(amount) {
        const num = Number(amount);
        if (!Number.isInteger(num) || num <= 0) throw new Error(ERROR.PURCHASE_POSITIVE);
        if (num % 1000 !== 0) throw new Error(ERROR.PURCHASE_UNIT);
        return num;
    },

    validateWinningNumbers(csv) {
        const parsed = csv.split(",").map((n) => Number(n.trim()));
        if (parsed.length !== 6) throw new Error(ERROR.WINNING_COUNT);
        if (new Set(parsed).size !== 6) throw new Error(ERROR.WINNING_DUP);
        parsed.forEach((num) => Validator.validateNumberRange(num));
        return parsed;
    },

    validateBonusNumber(bonus, winningNumbers) {
        const num = Number(bonus);
        if (!Number.isInteger(num)) throw new Error(ERROR.BONUS_INT);
        Validator.validateNumberRange(num);
        if (winningNumbers.includes(num)) throw new Error(ERROR.BONUS_DUP);
        return num;
    },

    validateNumberRange(num) {
        if (num < RANGE.MIN || num > RANGE.MAX) throw new Error(ERROR.NUMBER_RANGE);
    },
};