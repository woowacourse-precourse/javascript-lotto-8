import { LOTTO_PRICE } from '../constants/lotto.js';
import Shop from '../models/Shop.js';
import WinningLotto from '../models/WinningLotto.js';
import LottoService from '../service/LottoService.js';
import WinningService from '../service/WinningService.js';
import InputView from '../View/InputView.js';
import OutputView from '../View/OutputView.js';

export default class LottoController {
  #lottoService;
  #winningService;
  #shop;

  constructor() {
    this.#lottoService = new LottoService();
    this.#winningService = new WinningService();
  }
  // 로또 구입
  async purchaseLotto() {
    try {
      // 구입 금액 입력
      const purchaseAmount = Number(await InputView.readPurchaseAmount());

      // 구입한 금액 만큼 티켓 수 확인
      const count = purchaseAmount / LOTTO_PRICE;

      // 티켓 수 만큼 로또 생성
      const tickets = this.#lottoService.generateTickets(count);

      // Shop 생성 (유효성 검사 포함)
      this.#shop = new Shop(purchaseAmount, tickets);

      // 로또 구매 결과 출력
      OutputView.printPurchase(this.#shop);
    } catch (error) {
      OutputView.printError(error.message);
      await this.purchaseLotto();
    }
  }

  // 로또 당첨 결과 확인
  async resultLotto() {
    try {
      // 로또 당첨번호 입력
      const winningNumbers = await InputView.readWinningLotto();

      // 보너스 번호 입력
      const bonusNumber = await InputView.readBonusNumber();

      // 당첨 번호 객체 생성 (유효성 검사 포함)
      const winningLotto = new WinningLotto(
        winningNumbers,
        Number(bonusNumber),
      );

      // 당첨 내용 판단
      const result = await this.#winningService.getResult(
        this.#shop,
        winningLotto,
      );

      // 당첨 내역, 수익률 출력
      OutputView.printWinningStatistics(result);
    } catch (error) {
      OutputView.printError(error.message);
      await this.resultLotto();
    }
  }

  reset() {
    this.#shop = null;
  }
}
