import {Console} from "@woowacourse/mission-utils";
import InputView from "./InputView.js";
import {Validator} from "./Validator.js";
import LottoStore from "./LottoStore.js";
import WinningLotto from "./WinningLotto.js";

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
            Console.print(`\n당첨 번호: ${winningLotto.getWinningNumbers().join(", ")}`);
            Console.print(`보너스 번호: ${winningLotto.getBonusNumber()}`);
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