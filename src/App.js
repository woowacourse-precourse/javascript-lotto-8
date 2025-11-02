import {Console} from "@woowacourse/mission-utils";
import InputView from "./InputView.js";
import {Validator} from "./Validator.js";
import LottoStore from "./LottoStore.js";

class App {
    async run() {
        try {
            const input = await InputView.readPurchaseAmount();
            const amount = Validator.validatePurchaseAmount(input);

            const store = new LottoStore(amount);
            const lottos = store.issueLottos();

            Console.print(`${lottos.length}개를 구매했습니다.`);
            lottos.forEach((lotto) => Console.print(`[${lotto.getNumbers().join(", ")}]`));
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