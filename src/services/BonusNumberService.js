import {validateBonusNumber} from '../utils/validators.js';

export class BonusNumberService {
    static parse(input, winningNumbers) {
        return validateBonusNumber(input, winningNumbers);
    }
}
