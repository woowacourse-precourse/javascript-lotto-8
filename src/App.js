import { Console, Random } from "@woowacourse/mission-utils";
import PurchaseValidator from "./PurchaseValidator.js";
import Lotto from "./Lotto.js";
import WinningNumberValidator from "./WinningNumberValidator.js";
import BonusNumberValidator from "./BonusNumberValidator.js";
import LottoResult from "./LottoResult.js";

class App {
  constructor() {
    this.lottos = []; // 발행된 로또들을 저장할 배열
    this.winningNumbers = [];
    this.bonusNumber = null;
  }

  async run() {
    const purchaseAmount = await this.#askPurchaseAmount();
    this.#publishLottos(purchaseAmount); // 🚀 발행 호출 추가

    //확인용
    Console.print(`\n${this.lottos.length}개를 구매했습니다.`);
    this.lottos.forEach((lotto) => {
      Console.print(`[${lotto.getSortedNumbers().join(", ")}]`);
    });

    //당첨 번호 입력하기
    this.winningNumbers = await this.#askWinningNumbers();
    Console.print(`당첨 번호: [${this.winningNumbers.join(", ")}]`);

    //보너스 번호 입력
    this.bonusNumber = await this.#askBonusNumber(this.winningNumbers);
    Console.print(`보너스 번호: ${this.bonusNumber}`);

    //최종 결과(수익률 등)
    const result = new LottoResult();
    this.lottos.forEach((lotto) => {
      const rank = lotto.calculateRank(this.winningNumbers, this.bonusNumber);
      result.add(rank);
    });

    const stats = result.getStatistics();
    Console.print("\n당첨 통계");
    Console.print("---");
    Console.print(`3개 일치 (5,000원) - ${stats.get(5)}개`);
    Console.print(`4개 일치 (50,000원) - ${stats.get(4)}개`);
    Console.print(`5개 일치 (1,500,000원) - ${stats.get(3)}개`);
    Console.print(
      `5개 일치, 보너스 볼 일치 (30,000,000원) - ${stats.get(2)}개`
    );
    Console.print(`6개 일치 (2,000,000,000원) - ${stats.get(1)}개`);

    const profitRate = result.calculateProfitRate(purchaseAmount);
    Console.print(`총 수익률은 ${profitRate}%입니다.`);
  }

  async #askPurchaseAmount() {
    while (true) {
      try {
        const input =
          await Console.readLineAsync("구입금액을 입력해 주세요.\n");
        return PurchaseValidator.validate(input); // 성공 시 return → while 종료
      } catch (error) {
        Console.print(error.message); // [ERROR] 출력 후 다시 입력
      }
    }
  }

  async #askWinningNumbers() {
    while (true) {
      try {
        const input =
          await Console.readLineAsync("당첨 번호를 입력해 주세요.\n");
        return WinningNumberValidator.validate(input);
      } catch (error) {
        Console.print(error.message);
      }
    }
  }

  #publishLottos(purchaseAmount) {
    const count = purchaseAmount / 1000;
    for (let i = 0; i < count; i++) {
      const numbers = Random.pickUniqueNumbersInRange(1, 45, 6);
      const lotto = new Lotto(numbers);
      this.lottos.push(lotto);
    }
  }

  async #askBonusNumber(winningNumbers) {
    while (true) {
      try {
        const input =
          await Console.readLineAsync("보너스 번호를 입력해 주세요.\n");
        return BonusNumberValidator.validate(input, winningNumbers);
      } catch (error) {
        Console.print(error.message);
      }
    }
  }
}

export default App;
