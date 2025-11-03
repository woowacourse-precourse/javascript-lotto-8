import { Console, Random } from '@woowacourse/mission-utils';
import Lotto from './Lotto.js';
import WinningLotto from './WinningLotto.js';

class App {
  #lottos;
  #purchaseAmount;

  async run() {
    await this.#readPurchaseAmount();
    await this.#readWinningNumbers();
  }

  async #readPurchaseAmount() {
    try {
      const input = await Console.readLineAsync('구입금액을 입력해 주세요.\n');
      this.#validateAndIssueLottos(input);
    } catch (error) {
      Console.print(error.message);
      await this.#readPurchaseAmount();
    }
  }

  #validateAndIssueLottos(input) {
    const amount = this.#parsePurchaseAmount(input);
    this.#purchaseAmount = amount;
    this.#issueLottos(amount);
  }

  #parsePurchaseAmount(input) {
    const amount = Number(input);
    this.#validateAmount(amount);
    return amount;
  }

  #validateAmount(amount) {
    if (Number.isNaN(amount) || amount <= 0) {
      throw new Error('[ERROR] 구입 금액은 양수여야 합니다.');
    }
    if (amount % 1000 !== 0) {
      throw new Error('[ERROR] 구입 금액은 1,000원 단위여야 합니다.');
    }
  }

  #issueLottos(amount) {
    const lottoCount = amount / 1000;
    this.#lottos = [];
    for (let i = 0; i < lottoCount; i++) {
      const numbers = Random.pickUniqueNumbersInRange(1, 45, 6);
      this.#lottos.push(new Lotto(numbers));
    }
    this.#printLottos();
  }

  #printLottos() {
    Console.print(`\n${this.#lottos.length}개를 구매했습니다.`);
    this.#lottos.forEach((lotto) => {
      const numbers = lotto.getNumbers();
      Console.print(`[${numbers.join(', ')}]`);
    });
  }

  async #readWinningNumbers() {
    try {
      const input = await Console.readLineAsync(
        '\n당첨 번호를 입력해 주세요.\n'
      );
      const numbers = this.#parseWinningNumbers(input);
      await this.#readBonusNumber(numbers);
    } catch (error) {
      Console.print(error.message);
      await this.#readWinningNumbers();
    }
  }

  #parseWinningNumbers(input) {
    return input.split(',').map(num => this.#parseNumber(num));
  }

  #parseNumber(numStr) {
    const parsed = Number(numStr.trim());
    if (Number.isNaN(parsed)) {
      throw new Error('[ERROR] 로또 번호는 숫자여야 합니다.');
    }
    return parsed;
  }

  async #readBonusNumber(winningNumbers) {
    try {
      const input = await Console.readLineAsync(
        '\n보너스 번호를 입력해 주세요.\n'
      );
      const bonusNumber = Number(input);
      if (Number.isNaN(bonusNumber)) {
        throw new Error('[ERROR] 보너스 번호는 숫자여야 합니다.');
      }
      const winningLotto = new WinningLotto(winningNumbers, bonusNumber);
      this.#calculateAndPrintResults(winningLotto);
    } catch (error) {
      Console.print(error.message);
      await this.#readBonusNumber(winningNumbers);
    }
  }

  #calculateAndPrintResults(winningLotto) {
    const results = this.#calculateResults(winningLotto);
    this.#printResults(results);
  }

  #calculateResults(winningLotto) {
    const results = {
      1: 0,
      2: 0,
      3: 0,
      4: 0,
      5: 0,
    };

    this.#lottos.forEach((lotto) => {
      const matchCount = lotto.getMatchCount(winningLotto.getNumbers());
      const hasBonus = lotto.hasBonus(winningLotto.getBonusNumber());
      const rank = this.#getRank(matchCount, hasBonus);

      if (rank) {
        results[rank]++;
      }
    });

    return results;
  }

  #getRank(matchCount, hasBonus) {
    if (matchCount === 6) {
      return 1;
    }
    if (matchCount === 5 && hasBonus) {
      return 2;
    }
    if (matchCount === 5) {
      return 3;
    }
    if (matchCount === 4) {
      return 4;
    }
    if (matchCount === 3) {
      return 5;
    }
    return null;
  }

  #printResults(results) {
    Console.print('\n당첨 통계\n---');
    this.#printWinningStatistics(results);
    this.#printProfitRate(results);
  }

  #printWinningStatistics(results) {
    const rewards = [
      { count: results[5], message: '3개 일치 (5,000원)' },
      { count: results[4], message: '4개 일치 (50,000원)' },
      { count: results[3], message: '5개 일치 (1,500,000원)' },
      { count: results[2], message: '5개 일치, 보너스 볼 일치 (30,000,000원)' },
      { count: results[1], message: '6개 일치 (2,000,000,000원)' },
    ];

    rewards.forEach((reward) => {
      Console.print(`${reward.message} - ${reward.count}개`);
    });
  }

  #printProfitRate(results) {
    const totalReward = this.#calculateTotalReward(results);
    const profitRate = ((totalReward / this.#purchaseAmount) * 100).toFixed(1);
    Console.print(`총 수익률은 ${profitRate}%입니다.`);
  }

  #calculateTotalReward(results) {
    const rewardPerRank = [0, 2000000000, 30000000, 1500000, 50000, 5000];
    let total = 0;

    for (let rank = 1; rank <= 5; rank++) {
      total += results[rank] * rewardPerRank[rank];
    }

    return total;
  }
}

export default App;
