import {
    Console
} from "@woowacourse/mission-utils";
import {
    MESSAGE,
    PRIZE_TABLE,
    PRIZE_KEYS
} from "../utils/Constants.js";
import {
    formatNumber,
    formatPercent
} from "../utils/Formatter.js";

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
        Console.print(`${lable} - ${count}개`);
    }
}

export const printROI = (roi) => {
    Console.print(`${MESSAGE.ROI_PREFIX}${formatPercent(roi)}${MESSAGE.ROT_SUFFIX}`);
}

export const printError = (e) => {
    Console.print(e.message);
}