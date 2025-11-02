import {parseWinningNumbers} from '../utils/validators.js';

export class WinningNumbersService {
    static parse(input) {
        return parseWinningNumbers(input);
    }
}
