import {Console} from '@woowacourse/mission-utils';
import {InputView} from '../views/InputView.js';
import {OutputView} from '../views/OutputView.js';
import {PurchaseService} from '../services/PurchaseService.js';
import {LottoService} from '../services/LottoService.js';
import {ResultService} from '../services/ResultService.js';
import {validatePurchaseAmount, parseWinningNumbers, validateBonusNumber} from '../utils/validators.js';

export class LottoController {
    async run() {
        const purchaseAmount = await this.#readPurchaseAmountWithRetry();
        const purchaseCount = PurchaseService.calculateTicketCount(purchaseAmount);

        const tickets = LottoService.generateTickets(purchaseCount);
        OutputView.printPurchasedTickets(tickets.map((t) => t.getNumbers()));

        const winningNumbers = await this.#readWinningNumbersWithRetry();
        const bonus = await this.#readBonusNumberWithRetry(winningNumbers);

        const result = ResultService.evaluateResults(tickets, winningNumbers, bonus, purchaseAmount);
        OutputView.printStatistics(result);
    }

    async #readPurchaseAmountWithRetry() {
        while (true) {
            try {
                const input = await InputView.readPurchaseAmount();
                return validatePurchaseAmount(input);
            } catch (error) {
                Console.print(error.message);
            }
        }
    }

    async #readWinningNumbersWithRetry() {
        while (true) {
            try {
                const input = await InputView.readWinningNumbers();
                return parseWinningNumbers(input);
            } catch (error) {
                Console.print(error.message);
            }
        }
    }

    async #readBonusNumberWithRetry(winningNumbers) {
        while (true) {
            try {
                const input = await InputView.readBonusNumber();
                return validateBonusNumber(input, winningNumbers);
            } catch (error) {
                Console.print(error.message);
            }
        }
    }
}