import { PRIZE_TABLE } from "../utils/Constants.js";

const countMatch = (a, bSet) => a.reduce((acc, n) => acc + (bSet.has(n) ? 1 : 0), 0);

export default class ResultCalculator {
    static tally(tickets, winning, bonus){
        const winSet = new Set(winning);
        const result = {
            3: 0,
            4: 0,
            5: 0,
            5.5: 0,
            6: 0
        };
        tickets.forEach(({
            numbers
        }) => {
            const m = countMatch(numbers, winSet);
            if (m < 3) return;
            if (m === 5 && numbers.includes(bonus)) return result[5.5] += 1;
            else result[m] += 1;
        });
        return result;
    }

    static totalPrize(tally) {
        return Object.entries(tally).reduce((sum, [k, cnt]) => sum + PRIZE_TABLE[Number(k)].amount * cnt, 0);
    }
}