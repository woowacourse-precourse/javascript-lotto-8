import {validateBonusNumber as validate} from '../utils/validators.js';

export const BonusNumberService = {
    parse(input, winningNumbers) {
        return validate(input, winningNumbers);
    },
};