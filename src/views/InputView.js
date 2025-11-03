import {Console} from '@woowacourse/mission-utils';
import {INPUT_MESSAGES} from '../constants/messages.js';

export const InputView = {
    async readPurchaseAmount() {
        const input = await Console.readLineAsync(INPUT_MESSAGES.AMOUNT);
        return input;
    },

    async readWinningNumbers() {
        const input = await Console.readLineAsync(INPUT_MESSAGES.WINNING_NUMBERS);
        return input;
    },

    async readBonusNumber() {
        const input = await Console.readLineAsync(INPUT_MESSAGES.BONUS_NUMBER);
        return input;
    },
};