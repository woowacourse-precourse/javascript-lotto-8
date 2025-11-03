import {
    Console
} from "@woowacourse/mission-utils";
import {
    MESSAGE,
    PRIZE_TABLE,
    PRIZE_KEYS
} from "../utils/Constants.js";
import Formatter from '../utils/Formatter.js';

export const printBought = (count) => {
    Console.print(`${count}${MESSAGE.BOUGHT_PREFIX}`);
}

export const printTickets = (tickets) => {
    tickets.forEach((t) => Console.print(t));
}

export const printStats = (tally) => {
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

export const printROI = (roi) => {
    Console.print(`${MESSAGE.ROI_PREFIX}${Formatter.prercent(roi)}${MESSAGE.ROT_SUFFIX}`);
}

export const printError = (e) => {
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