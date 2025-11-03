import { GAME_PARAMETER, INVESTMENT_ERROR_MESSAGES, MAIN_NUMBERS_ERROR_MESSAGES, BONUS_NUMBER_ERROR_MESSAGES } from '../constants/Constants.js';

class Validator {
    static validateInvestment(input) {
        this.#validateInvestmentFormat(input);
        this.#validateInvestmentRules(input);
    }
    
    static validateMainNumbers(input) {
        this.#validateMainFormat(input);
        
        const numbers = input.split(GAME_PARAMETER.NUMBERS_DELIMITER);
        const mainNumbers = numbers.map(Number);
        this.#validateMainLength(mainNumbers);
        this.#validateMainRange(mainNumbers);
        this.#validateMainDuplication(mainNumbers);

        return mainNumbers;
    }
    
    static validateBonusNumber(input, mainNumbers) {
        this.#validateBonusFormat(input);
        const bonusNumber = Number(input);

        this.#validateBonusRange(bonusNumber);
        this.#validateBonusDuplication(bonusNumber, mainNumbers);
    }

    static #validateInvestmentFormat(input) {
        if (!input || isNaN(input)) {
            throw new Error(INVESTMENT_ERROR_MESSAGES.INVESTMENT_NUMBER_ERROR);
        }

        if (!Number.isInteger(Number(input))) {
            throw new Error(INVESTMENT_ERROR_MESSAGES.INVESTMENT_INTEGER_ERROR);
        }
    }

    static #validateInvestmentRules(input) {
        const investment = Number(input);
        if (investment < GAME_PARAMETER.MIN_INVESTMENT) {
            throw new Error(INVESTMENT_ERROR_MESSAGES.MIN_LOTTO_ERROR);
        }
        if (investment % GAME_PARAMETER.MIN_INVESTMENT !== 0) {
            throw new Error(INVESTMENT_ERROR_MESSAGES.INVESTMENT_THOUSAND_ERROR);
        }
    }

    static #validateMainFormat(input) {
        if(!input) {
            throw new Error(MAIN_NUMBERS_ERROR_MESSAGES.MAIN_NUMBERS_COUNT_ERROR);
        }
        const regex = GAME_PARAMETER.REGEX_NUMBER_WITH_COMMA;
        if (!regex.test(input)) {
            throw new Error(MAIN_NUMBERS_ERROR_MESSAGES.MAIN_NUMBERS_FORMAT_ERROR);
        }
        const numbers = input.split(GAME_PARAMETER.NUMBERS_DELIMITER);
        if (numbers.some(number => number === '' || isNaN(number))) {
            throw new Error(MAIN_NUMBERS_ERROR_MESSAGES.MAIN_NUMBERS_NUMBER_ERROR);
        }
    }
    
    static #validateMainLength(mainNumbers) {
        if (mainNumbers.length !== GAME_PARAMETER.LOTTO_NUMBERS_COUNT) {
            throw new Error(MAIN_NUMBERS_ERROR_MESSAGES.MAIN_NUMBERS_COUNT_ERROR);
        }
    }
    
    static #validateMainRange(mainNumbers) {
        if (mainNumbers.some(number => number < GAME_PARAMETER.MIN_LOTTO_RANGE || number > GAME_PARAMETER.MAX_LOTTO_RANGE)) {
            throw new Error(MAIN_NUMBERS_ERROR_MESSAGES.MAIN_NUMBERS_RANGE_ERROR);
        }
    }

    static #validateMainDuplication(mainNumbers) {
        const mainNumbersSet = new Set(mainNumbers);

        if (mainNumbersSet.size !== GAME_PARAMETER.LOTTO_NUMBERS_COUNT) {
            throw new Error(MAIN_NUMBERS_ERROR_MESSAGES.MAIN_NUMBERS_DUPLICATION_ERROR);
        }
    }

    static #validateBonusFormat(input) {
        if(!input || isNaN(input)) {
            throw new Error(BONUS_NUMBER_ERROR_MESSAGES.BONUS_NUMBER_COUNT_ERROR);
        }
        const regex = GAME_PARAMETER.REGEX_NUMBER;
        if (!regex.test(input)) {
            throw new Error(BONUS_NUMBER_ERROR_MESSAGES.BONUS_NUMBER_FORMAT_ERROR);
        }
    }

    static #validateBonusRange(bonusNumber) {
        if (bonusNumber < GAME_PARAMETER.MIN_LOTTO_RANGE || bonusNumber > GAME_PARAMETER.MAX_LOTTO_RANGE) {
            throw new Error(BONUS_NUMBER_ERROR_MESSAGES.BONUS_NUMBER_RANGE_ERROR);
        }
    }

    static #validateBonusDuplication(bonusNumber, mainNumbers) {
        const mainNumbersSet = new Set(mainNumbers);

        if (mainNumbersSet.has(bonusNumber)) {
            throw new Error(BONUS_NUMBER_ERROR_MESSAGES.BONUS_NUMBER_DUPLICATION_ERROR);
        }
    }
}

export default Validator;