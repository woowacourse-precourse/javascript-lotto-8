import { Console } from "@woowacourse/mission-utils";
import { System_Message } from "../constants/message.js";
class InputView{
    static async readPurchaseAmount(){
        const INPUT = await Console.readLineAsync(`${System_Message.PROMPT_INPUT_MESSAGE}\n`);
        return INPUT;
    }
}

export default InputView;