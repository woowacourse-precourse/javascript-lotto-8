import { LOTTO, ERRORS } from "./utils/Constants.js";
import* as InputParser from './utils/InputParser.js';

export default class Lotto {
    #numbers;

    constructor(numbers) {
        this.#validate(numbers);
        this.#numbers = [...numbers].sort((a, b) => a - b);
    }
    
    #validate(numbers) {
        if(numbers.length !== LOTTO.PICK)
            throw new Error(`${ERRORS.PREFIXL}${ERRORS.LOTTO_SIZE}`);
        InputParser.validateRangeAndDup(numbers);
    }

    get numbers() {
        return this.#numbers;
    }
}