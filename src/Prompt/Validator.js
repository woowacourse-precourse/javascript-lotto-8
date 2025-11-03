import ERROR from "../Constant/Error";

class Validator {
    static ValidateSplit(input) {
        if (input.trim() === '' || !input) throw new Error(ERROR.EMPTY_INPUT);
        if (!input.includes(',')) throw new Error(ERROR.NOT_INPUT_PARSING);
    }
}

export default Validator;