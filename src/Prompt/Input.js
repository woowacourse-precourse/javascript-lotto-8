import { Console } from "@woowacourse/mission-utils";
import MESSAGE from "../Constant/Message.js";

class InputPrompt {
    async purchaseMoney() {
        return await Console.readLineAsync(MESSAGE.BUY_MONEY_ASK);       
    }
}

export default InputPrompt;