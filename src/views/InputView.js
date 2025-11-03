import { Console } from "@woowacourse/mission-utils";
import { System_Message } from "../constants/message.js";

class InputView{
    static async readPurchaseAmount(){
        const INPUT = await Console.readLineAsync(`${System_Message.PROMPT_INPUT_MESSAGE_PURCHASE_AMOUT}\n`);
        return INPUT;
    }
    static async readWinningNumbers(){
        const INPUT = await Console.readLineAsync(`${System_Message.PROMPT_INPUT_MESSAGE_WINNING_NUMBERS}\n`);
        return INPUT;
    }
    static async readBonusNumber(){
        const INPUT = await Console.readLineAsync(`${System_Message.PROMPT_INPUT_MESSAGE_BONUS_NUMBER}\n`);
        return INPUT;
    }
}

export default InputView;