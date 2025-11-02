import { Console } from "@woowacourse/mission-utils";
import MESSAGE from "../Constant/Message.js";

class InputPrompt {
    async purchaseMoney() {
        return await Console.readLineAsync(MESSAGE.BUY_MONEY_ASK);       
    }

    async winningNumbers() {
        const stringNumbers = await Console.readLineAsync(MESSAGE.DEFINE_WINNING_NUMBER); 
        return stringNumbers.split(",");
    }

    async bonusNumber() {
        return await Console.readLineAsync(MESSAGE.DEFINE_BONUS_NUMBER);
    }
}

export default InputPrompt;