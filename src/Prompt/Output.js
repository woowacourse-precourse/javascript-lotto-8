import { Console } from "@woowacourse/mission-utils";
import MESSAGE from "../Constant/Message.js";

class OutputPrompt {
    buyLottoNotify(count) {
        Console.print(count + MESSAGE.PURCHASE_LOTTO);
    }

    printLotto(lottoArray) {
        Console.print(lottoArray);
    }
}

export default OutputPrompt;