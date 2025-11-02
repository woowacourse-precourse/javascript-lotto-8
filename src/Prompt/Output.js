import { Console } from "@woowacourse/mission-utils";
import MESSAGE from "../Constant/Message.js";

class OutputPrompt {
    buyLottoNotify(count) {
        Console.print(count + MESSAGE.PURCHASE_LOTTO);
    }

    printLotto(lottoArray) {
        Console.print(lottoArray);
    }

    printStatisticsNotify() {
        Console.print(MESSAGE.WINNING_STATISTICS);
        Console.print(MESSAGE.DASH_LINE);
    }

    printWinningHistory(history) {
        for(let i = 0; i < 5; i++) {
            Console.print(`${MESSAGE.WINNING_HISTORY[i]} - ${history[i]}개`);
        }
    }
}

export default OutputPrompt;