import InputView from "./InputView.js";
import OutputView from "./OutputView.js";
import {Validator} from "./Validator.js";
import LottoStore from "./LottoStore.js";
import WinningLotto from "./WinningLotto.js";
import Result from "./Result.js";
import {PROMPT} from "./constants.js";

class App {
    async run() {
        const purchaseAmount = await this.retryUntilValid(() =>
                InputView.readPurchaseAmount(PROMPT.PURCHASE),
            Validator.validatePurchaseAmount
        );

        const store = new LottoStore(purchaseAmount);
        const lottos = store.issueLottos();
        OutputView.printPurchaseResult(lottos);

        const winningNumbers = await this.retryUntilValid(() =>
                InputView.readWinningNumbers(PROMPT.WINNING),
            Validator.validateWinningNumbers
        );

        const bonusNumber = await this.retryUntilValid(() =>
                InputView.readBonusNumber(PROMPT.BONUS),
            (input) => Validator.validateBonusNumber(input, winningNumbers)
        );

        const winningLotto = new WinningLotto(winningNumbers, bonusNumber);
        const result = new Result(lottos, winningLotto, purchaseAmount);
        OutputView.printResult(result);
    }

    async retryUntilValid(readFn, validateFn) {
        // eslint-disable-next-line no-constant-condition
        while (true) {
            try {
                const input = await readFn();
                return validateFn(input);
            } catch (error) {
                OutputView.printError(error);
            }
        }
    }
}

export default App;