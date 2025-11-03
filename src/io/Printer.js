import {
    Console
} from "@woowacourse/mission-utils";
import {
    MESSAGE,
    PRIZE_TABLE,
    PRIZE_KEYS
} from "../utils/Constants.js";
import * as Formatter from '../utils/Formatter.js';

export const bought = (count) => {
    Console.print(`${count}${MESSAGE.BOUGHT_PREFIX}`);
}

export const tickets = (tickets) => {
    tickets.forEach((t) => Console.print(Formatter.numbers(t.numbers)));
}

export const stats = (tally) => {
    Console.print("");
    Console.print(MESSAGE.STATS_TITLE);
    Console.print(MESSAGE.DIVDER);

    for (const key of PRIZE_KEYS) {
        const {
            label
        } = PRIZE_TABLE[key];
        const count = tally[key] || 0;
        Console.print(`${label} - ${count}개`);
    }
}

export const roi = (roi) => {
    Console.print(`${MESSAGE.ROI_PREFIX}${Formatter.percent(roi)}${MESSAGE.ROT_SUFFIX}`);
}

export const error = (e) => {
    Console.print(e.message);
}

export const askMoney = async () => {
    const input = await Console.readLineAsync(MESSAGE.ASK_MONEY);
    return input;
}

export const askWinnig = async () => {
    const input = await Console.readLineAsync(MESSAGE.ASK_WINNIG);
    return input; 
}

export const askBonus = async () => {
    const input = await Console.readLineAsync(MESSAGE.ASK_BONUS);
    return input;
}