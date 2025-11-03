import {Console} from '@woowacourse/mission-utils';
import {InputView} from '../views/InputView.js';
import {OutputView} from '../views/OutputView.js';
import {PurchaseService} from '../services/PurchaseService.js';
import {LottoService} from '../services/LottoService.js';
import {ResultService} from '../services/ResultService.js';
import {parseWinningNumbers, validateBonusNumber} from '../utils/validators.js';

export class LottoController {
    async run() {
        try {
            const purchaseAmount = await InputView.readPurchaseAmount();
            const purchaseCount = PurchaseService.calculateTicketCount(purchaseAmount);

            const tickets = LottoService.generateTickets(purchaseCount);
            OutputView.printPurchasedTickets(tickets.map((t) => t.getNumbers()));

            const winningNumbersInput = await InputView.readWinningNumbers();
            const winningNumbers = parseWinningNumbers(winningNumbersInput);

            const bonusInput = await InputView.readBonusNumber();
            const bonus = validateBonusNumber(bonusInput, winningNumbers);

            const result = ResultService.evaluateResults(tickets, winningNumbers, bonus, purchaseAmount);
            OutputView.printStatistics(result);
        } catch (error) {
            Console.print(error.message);
        }
    }
}