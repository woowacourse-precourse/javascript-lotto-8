import { LOTTO_RULES, ERROR_MESSAGES } from "./Constants";
import Lotto from "./Lotto";

const Validator = {
    validatePurchaseAmount(amount) {
        if (isNaN(amount)) {
            throw new Error(`${ERROR_MESSAGES.PREFIX} ${ERROR_MESSAGES.NOT_A_NUMBER}`);
        }
        if (amount < LOTTO_RULES.PRICE) {
            throw new Error(`${ERROR_MESSAGES.PREFIX} ${ERROR_MESSAGES.AMOUNT_LESS_THAN_PRICE}`);
        }
        if (amount % LOTTO_RULES.PRICE !== 0) {
            throw new Error(`${ERROR_MESSAGES.PREFIX} ${ERROR_MESSAGES.INVALID_AMOUNT_UNIT}`);
        }
    },

    validateWinningNumbers(numbers) {
        try {
            new Lotto(numbers);
        } catch (error) {
            throw error;
        }
    },

    validateBonusNumber(bonusNumber, winningNumbers) {
        if (isNaN(bonusNumber)) {
            throw new Error(`${ERROR_MESSAGES.PREFIX} ${ERROR_MESSAGES.NOT_A_NUMBER}`);
        }
        if (bonusNumber < LOTTO_RULES.MIN_NUMBER || bonusNumber > LOTTO_RULES.MAX_NUMBER) {
            throw new Error(`${ERROR_MESSAGES.PREFIX} ${ERROR_MESSAGES.OUT_OF_RANGE}`);
        }
        if (winningNumbers.includes(bonusNumber)) {
            throw new Error(`${ERROR_MESSAGES.PREFIX} ${ERROR_MESSAGES.DUPLICATE_WITH_WINNING_NUMBERS}`);
        }
    },
};

export default Validator;