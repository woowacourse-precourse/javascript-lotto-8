import {Console} from "@woowacourse/mission-utils";
import InputView from "./InputView.js";
import {Validator} from "./Validator.js";

class App {
    async run() {
        try {
            const input = await InputView.readPurchaseAmount();
            const amount = Validator.validatePurchaseAmount(input);

            const count = amount / 1000;
            Console.print(`${count}개를 구매했습니다.`);
        } catch (error) {
            const message = error.message.startsWith("[ERROR]")
                ? error.message
                : `[ERROR] ${error.message}`;
            Console.print(message);
            throw error;
        }
    }
}

export default App;