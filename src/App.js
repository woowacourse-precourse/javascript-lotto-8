import { Console, Random } from "@woowacourse/mission-utils";

class App {
  #lottos;
  #purchaseAmount;

  async run() {
    await this.#readPurchaseAmount();
  }

  async #readPurchaseAmount() {
    try {
      const input = await Console.readLineAsync("구입금액을 입력해 주세요.\n");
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
      throw new Error("[ERROR] 구입 금액은 양수여야 합니다.");
    }
    if (amount % 1000 !== 0) {
      throw new Error("[ERROR] 구입 금액은 1,000원 단위여야 합니다.");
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
    this.#lottos.forEach(lotto => {
      const numbers = lotto.getNumbers();
      Console.print(`[${numbers.join(", ")}]`);
    });
  }

  #parseWinningNumbers(input) {
    const numbers = input.split(",").map(num => {
      const parsed = Number(num.trim());
      if (Number.isNaN(parsed)) {
        throw new Error("[ERROR] 로또 번호는 숫자여야 합니다.");
      }
      return parsed;
    });
    return numbers;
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
