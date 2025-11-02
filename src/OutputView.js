import {Console} from "@woowacourse/mission-utils";
import {TEXT, ERROR} from "./constants.js";

const OutputView = {
    printPurchaseResult(lottos) {
        Console.print(TEXT.PURCHASED(lottos.length));
        lottos.forEach((lotto) => Console.print(TEXT.LOTTO_LINE(lotto.getNumbers())));
    },

    printResult(result) {
        Console.print(TEXT.STAT_HEADER);
        Object.entries(result.getResults()).forEach(([label, count]) => {
            Console.print(`${label} - ${count}개`);
        });
        Console.print(TEXT.PROFIT(result.getProfitRate()));
    },

    printError(error) {
        const message = error.message.startsWith(ERROR.PREFIX)
            ? error.message
            : `${ERROR.PREFIX} ${error.message}`;
        Console.print(message);
    },
};

export default OutputView;