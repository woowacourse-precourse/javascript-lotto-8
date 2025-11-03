import { Console, Random } from "@woowacourse/mission-utils";
import Lotto from "./Lotto.js";
const LOTTO_PRICE = 1000;
const RANK = {
  FIRST: "first",
  SECOND: "second",
  THIRD: "third",
  FOURTH: "fourth",
  FIFTH: "fifth",
};
const RANK_INFO = {
  [RANK.FIRST]: { matchCount: 6, prize: 2000000000, requireBonus: false },
  [RANK.SECOND]: { matchCount: 5, prize: 30000000, requireBonus: true },
  [RANK.THIRD]: { matchCount: 5, prize: 1500000, requireBonus: false },
  [RANK.FOURTH]: { matchCount: 4, prize: 50000, requireBonus: false },
  [RANK.FIFTH]: { matchCount: 3, prize: 5000, requireBonus: false },
};
class App {
  async run() {
    const payAmount = await this.readPayAmount();
    const numberOfLottos = this.calculateNumberOfLottos(payAmount);
    const lottos = this.generateLottos(numberOfLottos);
    const winningNumbers = await this.readWinningNumbers();
    const bonusNumber = await this.readBonusNumber();
    this.printWinningStatistics(lottos, winningNumbers, bonusNumber, payAmount);
  }
  async readPayAmount() {
    try {
      const userInput = await Console.readLineAsync(
        "구입금액을 입력해 주세요.\n"
      );
      return this.validatePayAmount(userInput);
    } catch (error) {
      Console.print(error.message);
      return this.readPayAmount();
    }
  }

  validatePayAmount(userInput) {
    const payAmount = Number(userInput);
    if (isNaN(payAmount) || payAmount <= 0) {
      throw new Error("[ERROR] 유효한 금액을 입력해 주세요.");
    }
    if (payAmount % LOTTO_PRICE !== 0) {
      throw new Error(
        `[ERROR] 구입 금액은 ${LOTTO_PRICE}원으로 나눠떨어지게 입력해 주세요.`
      );
    }
    return payAmount;
  }

  calculateNumberOfLottos(payAmount) {
    return payAmount / LOTTO_PRICE;
  }

  generateLottos(count) {
    Console.print(`\n${count}개를 구매했습니다.`);
    const lottos = [];
    for (let i = 0; i < count; i++) {
      const numbers = Random.pickUniqueNumbersInRange(1, 45, 6);
      const lotto = new Lotto(numbers);
      lottos.push(lotto);
      Console.print(lotto.toString());
    }
    return lottos;
  }

  async readWinningNumbers() {
    try {
      const userInput = await Console.readLineAsync(
        "\n당첨 번호를 입력해 주세요.\n"
      );
      return this.validateWinningNumbersInput(userInput);
    } catch (error) {
      Console.print(error.message);
      return this.readWinningNumbers();
    }
  }

  validateWinningNumbersInput(userInput) {
    if (!userInput.includes(",")) {
      throw new Error("[ERROR] 당첨 번호는 쉼표로 구분하여 입력해 주세요.");
    }

    const numberStrings = userInput.split(",").map((num) => num.trim());
    const numbers = numberStrings.map(Number);

    if (numbers.some((num) => isNaN(num))) {
      throw new Error("[ERROR] 당첨 번호는 숫자여야 합니다.");
    }

    new Lotto(numbers);
    return numbers;
  }

  async readBonusNumber() {
    try {
      const userInput = await Console.readLineAsync(
        "\n보너스 번호를 입력해 주세요.\n"
      );
      return this.validateBonusNumberInput(userInput.trim());
    } catch (error) {
      Console.print(error.message);
      return this.readBonusNumber();
    }
  }

  validateBonusNumberInput(numberString) {
    const number = Number(numberString);
    if (isNaN(number)) {
      throw new Error("[ERROR] 보너스 번호는 숫자여야 합니다.");
    }
    if (number < 1 || number > 45) {
      throw new Error("[ERROR] 보너스 번호는 1부터 45 사이의 숫자여야 합니다.");
    }
    return number;
  }

  printWinningStatistics(lottos, winningNumbers, bonusNumber, payAmount) {
    Console.print("\n당첨 통계");
    Console.print("---");
    const statistics = this.calculateStatistics(
      lottos,
      winningNumbers,
      bonusNumber
    );
    this.printEachRank(statistics);
    this.printProfitRate(statistics, payAmount);
  }

  calculateStatistics(lottos, winningNumbers, bonusNumber) {
    const statistics = {
      [RANK.FIFTH]: 0,
      [RANK.FOURTH]: 0,
      [RANK.THIRD]: 0,
      [RANK.SECOND]: 0,
      [RANK.FIRST]: 0,
    };
    lottos.forEach((lotto) => {
      const rank = this.determineRank(lotto, winningNumbers, bonusNumber);
      if (rank) {
        statistics[rank]++;
      }
    });
    return statistics;
  }

  determineRank(lotto, winningNumbers, bonusNumber) {
    const matchCount = lotto.countMatches(winningNumbers);
    const hasBonus = lotto.hasNumber(bonusNumber);

    if (matchCount === 6) return RANK.FIRST;
    if (matchCount === 5 && hasBonus) return RANK.SECOND;
    if (matchCount === 5) return RANK.THIRD;
    if (matchCount === 4) return RANK.FOURTH;
    if (matchCount === 3) return RANK.FIFTH;
    return null;
  }

  printEachRank(statistics) {
    Console.print(this.formatRankMessage(RANK.FIFTH, statistics[RANK.FIFTH]));
    Console.print(this.formatRankMessage(RANK.FOURTH, statistics[RANK.FOURTH]));
    Console.print(this.formatRankMessage(RANK.THIRD, statistics[RANK.THIRD]));
    Console.print(this.formatRankMessage(RANK.SECOND, statistics[RANK.SECOND]));
    Console.print(this.formatRankMessage(RANK.FIRST, statistics[RANK.FIRST]));
  }

  formatRankMessage(rank, count) {
    const { matchCount, prize, requireBonus } = RANK_INFO[rank];
    const bonusText = requireBonus ? ", 보너스 볼 일치" : "";
    return `${matchCount}개 일치${bonusText} (${prize.toLocaleString()}원) - ${count}개`;
  }

  printProfitRate(statistics, payAmount) {
    const totalProfit = this.calculateTotalProfit(statistics);
    const profitRate = ((totalProfit / payAmount) * 100).toFixed(1);
    Console.print(`총 수익률은 ${profitRate}%입니다.`);
  }

  calculateTotalProfit(statistics) {
    return Object.keys(RANK).reduce((total, rankKey) => {
      const rank = RANK[rankKey];
      return total + statistics[rank] * RANK_INFO[rank].prize;
    }, 0);
  }
}

export default App;
