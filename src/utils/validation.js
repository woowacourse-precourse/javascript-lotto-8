import { LOTTO_RULE, ERROR_MESSAGE, RANKING } from './constants.js';

// 모든 검증 실패시 에러
class Validation {
    static throwError(message) {
        throw new Error(`${ERROR_MESSAGE.PREFIX} ${message}`);
    }

    // 구매 금액 검증
    static validatePurchaseAmount(amount) {
        this.validateIsNumber(amount, ERROR_MESSAGE.INVALID_PURCHASE_AMOUNT);
        this.validateIsPositiveInteger(amount, ERROR_MESSAGE.INVALID_PURCHASE_AMOUNT);
        this.validateDivisibleByUnit(amount);
    }

    static validateDivisibleByUnit(amount) {
        if (amount % LOTTO_RULE.PRICE !== 0 || amount < LOTTO_RULE.PRICE) {
            this.throwError(ERROR_MESSAGE.INVALID_PURCHASE_AMOUNT);
        }
    }

    // 숫자 검증 (숫자, 양의 정수, 로또 번호 범위)
    static validateIsNumber(value, message) {
        if (Number.isNaN(value)) {
            this.throwError(message);
        }
    }

    static validateIsPositiveInteger(value, message) {
        if (!Number.isInteger(value) || value <= 0) {
            this.throwError(message);
        }
    }

    static validateNumberRange(number) {
        if (number < LOTTO_RULE.MIN_NUMBER || number > LOTTO_RULE.MAX_NUMBER) {
            this.throwError(ERROR_MESSAGE.INVALID_NUMBER_RANGE);
        }
    }

    // 로또 번호 전체 검증
    static validateLottoNumbers(numbers) {
        this.validateLottoCount(numbers);
        this.validateNoDuplicates(numbers);
        numbers.forEach((number) => {
            this.validateIsNumber(number, ERROR_MESSAGE.INVALID_INPUT_TYPE);
            this.validateIsPositiveInteger(number, ERROR_MESSAGE.INVALID_INPUT_TYPE);
            this.validateNumberRange(number);
        });
    }

    static validateLottoCount(numbers) {
        if (numbers.length !== LOTTO_RULE.COUNT) {
            this.throwError(ERROR_MESSAGE.INVALID_LOTTO_COUNT);
        }
    }

    static validateNoDuplicates(numbers) {
        const uniqueNumbers = new Set(numbers);
        if (uniqueNumbers.size !== numbers.length) {
            this.throwError(ERROR_MESSAGE.DUPLICATE_NUMBERS);
        }
    }

    // 보너스 번호 검증
    static validateBonusNumber(bonusNumber, winningNumbers) {
        this.validateIsNumber(bonusNumber, ERROR_MESSAGE.INVALID_INPUT_TYPE);
        this.validateIsPositiveInteger(bonusNumber, ERROR_MESSAGE.INVALID_INPUT_TYPE);
        this.validateNumberRange(bonusNumber);
        this.validateBonusNotDuplicate(bonusNumber, winningNumbers);
    }

    static validateBonusNotDuplicate(bonusNumber, winningNumbers) {
        if (winningNumbers.includes(bonusNumber)) {
            this.throwError(ERROR_MESSAGE.WINNING_AND_BONUS_DUPLICATE);
        }
    }
}

export default Validation;