import { Console } from '@woowacourse/mission-utils';
import { PRIZE_MONEY, OUTPUT_MESSAGES } from '../constants/Constants.js';

class OutputView {
    static printGame(numbers) {
        const count = numbers.length;
        Console.print(`${OUTPUT_MESSAGES.ENTER_LINE}${count}${OUTPUT_MESSAGES.OUTPUT_PURCHASE}`);
        numbers.forEach(number => {
            const each = number.join(OUTPUT_MESSAGES.NUMBERS_DELIMITER_WITH_SPACE);
            Console.print(`[${each}]`);
        });
    }

    static printResult(result, percent) {
        const keys = Object.keys(result);
        Console.print(OUTPUT_MESSAGES.OUTPUT_STASTICS);
        Console.print(OUTPUT_MESSAGES.OUTPUT_BOUNDARY);
        keys.forEach(key => {
            const prize = PRIZE_MONEY[key]
            Console.print(`${key} (${prize.toLocaleString()}${OUTPUT_MESSAGES.OUTPUT_WON})${OUTPUT_MESSAGES.OUTPUT_DASH}${result[key]}${OUTPUT_MESSAGES.OUTPUT_COUNT}`);
        })
        Console.print(`${OUTPUT_MESSAGES.OUTPUT_PERCENT_START}${percent}${OUTPUT_MESSAGES.OUTPUT_PERCENT_END}`)
    }

    static printError(message) {
        Console.print(message);
    }
}

export default OutputView;