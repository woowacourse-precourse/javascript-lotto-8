import {Console} from "@woowacourse/mission-utils";
import InputView from "./InputView.js";
import {Validator} from "./Validator.js";
import LottoStore from "./LottoStore.js";
import WinningLotto from "./WinningLotto.js";
import Result from "./Result.js";

class App {
    async run() {
        try {
            const purchaseInput = await InputView.readPurchaseAmount();
            const purchaseAmount = Validator.validatePurchaseAmount(purchaseInput);

            const store = new LottoStore(purchaseAmount);
            const lottos = store.issueLottos();

            Console.print(`${lottos.length}개를 구매했습니다.`);
            lottos.forEach((lotto) => Console.print(`[${lotto.getNumbers().join(", ")}]`));

            const winningInput = await InputView.readWinningNumbers();
            const winningNumbers = Validator.validateWinningNumbers(winningInput);
            const bonusInput = await InputView.readBonusNumber();
            const bonusNumber = Validator.validateBonusNumber(bonusInput, winningNumbers);

            const winningLotto = new WinningLotto(winningNumbers, bonusNumber);
            const result = new Result(lottos, winningLotto, purchaseAmount);

            Console.print("\n당첨 통계\n---");
            Object.entries(result.getResults()).forEach(([label, count]) => {
                Console.print(`${label} - ${count}개`);
            });

            Console.print(`총 수익률은 ${result.getProfitRate()}%입니다.`);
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