import {parseWinningNumbers as parse} from '../utils/validators.js';

export const WinningNumbersService = {
    parse(input) {
        return parse(input);
    },
};