import {Console} from '@woowacourse/mission-utils';
import {OUTPUT_MESSAGES} from '../constants/messages.js';

export const OutputView = {
    printPurchasedTickets(tickets) {
        Console.print(OUTPUT_MESSAGES.PURCHASED_COUNT(tickets.length));
        tickets.forEach((ticket) => {
            Console.print(OUTPUT_MESSAGES.LOTTO_LINE(ticket));
        });
    },

    printStatistics(result) {
        Console.print(OUTPUT_MESSAGES.STATS_HEADER);
        Console.print(OUTPUT_MESSAGES.STATS_DIVIDER);

        result.stats.forEach(({match, prize, count, hasBonus}) => {
            Console.print(OUTPUT_MESSAGES.MATCH_LINE(match, prize, count, hasBonus));
        });

        Console.print(OUTPUT_MESSAGES.YIELD(result.yield));
    },
};