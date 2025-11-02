import {ERROR, RANGE} from "./constants.js";

class Lotto {
    #numbers;

    constructor(numbers) {
        this.#validate(numbers);
        this.#numbers = [...numbers].sort((a, b) => a - b);
    }

    #validate(numbers) {
        if (numbers.length !== 6) throw new Error(ERROR.LOTTO_COUNT);
        if (new Set(numbers).size !== 6) throw new Error(ERROR.LOTTO_DUP);
        numbers.forEach((num) => {
            if (num < RANGE.MIN || num > RANGE.MAX) throw new Error(ERROR.NUMBER_RANGE);
        });
    }

    getNumbers() {
        return this.#numbers;
    }
}

export default Lotto;