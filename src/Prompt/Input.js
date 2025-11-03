import { Console } from "@woowacourse/mission-utils";
import MESSAGE from "../Constant/Message.js";
import Validator from "./Validator.js";

class InputPrompt {

    async purchaseMoney() {
        return await Console.readLineAsync(MESSAGE.BUY_MONEY_ASK);       
    }

    async winningNumbers() {
        const numbers = await Console.readLineAsync(MESSAGE.DEFINE_WINNING_NUMBER);
        Validator.ValidateSplit(numbers);
        return numbers;
    }

    async bonusNumber() {
        return await Console.readLineAsync(MESSAGE.DEFINE_BONUS_NUMBER);
    }
}

export default InputPrompt;