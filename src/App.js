import {Console} from "@woowacourse/mission-utils";
import InputView from "./InputView.js";
import {Validator} from "./Validator.js";
import LottoStore from "./LottoStore.js";
import WinningLotto from "./WinningLotto.js";
import Result from "./Result.js";
import {PROMPT, TEXT, ERROR} from "./constants.js";

class App {
    async run() {
        const purchaseAmount = await this.promptPurchaseAmount();
        const store = new LottoStore(purchaseAmount);
        const lottos = store.issueLottos();

        Console.print(TEXT.PURCHASED(lottos.length));
        lottos.forEach((lotto) => Console.print(TEXT.LOTTO_LINE(lotto.getNumbers())));

        const winningNumbers = await this.promptWinningNumbers();
        const bonusNumber = await this.promptBonusNumber(winningNumbers);

        const winningLotto = new WinningLotto(winningNumbers, bonusNumber);
        const result = new Result(lottos, winningLotto, purchaseAmount);

        Console.print(TEXT.STAT_HEADER);
        Object.entries(result.getResults()).forEach(([label, count]) => {
            Console.print(`${label} - ${count}개`);
        });
        Console.print(TEXT.PROFIT(result.getProfitRate()));
    }

    async promptPurchaseAmount() {
        // eslint-disable-next-line no-constant-condition
        while (true) {
            try {
                const input = await InputView.readPurchaseAmount(PROMPT.PURCHASE);
                return Validator.validatePurchaseAmount(input);
            } catch (e) {
                this.printError(e);
            }
        }
    }

    async promptWinningNumbers() {
        // eslint-disable-next-line no-constant-condition
        while (true) {
            try {
                const input = await InputView.readWinningNumbers(PROMPT.WINNING);
                return Validator.validateWinningNumbers(input);
            } catch (e) {
                this.printError(e);
            }
        }
    }

    async promptBonusNumber(winningNumbers) {
        // eslint-disable-next-line no-constant-condition
        while (true) {
            try {
                const input = await InputView.readBonusNumber(PROMPT.BONUS);
                return Validator.validateBonusNumber(input, winningNumbers);
            } catch (e) {
                this.printError(e);
            }
        }
    }

    printError(e) {
        const msg = e?.message || "알 수 없는 오류가 발생했습니다.";
        if (msg.startsWith(ERROR.PREFIX)) {
            Console.print(msg);
            return;
        }
        Console.print(`${ERROR.PREFIX} ${msg}`);
    }
}

export default App;