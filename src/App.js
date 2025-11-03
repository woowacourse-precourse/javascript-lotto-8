import { Console, Random } from "@woowacourse/mission-utils";
import Lotto from "./Lotto.js";

class App {
  async run() {
    const amount = await this.readPurchaseAmount();         
    const lottos = this.issueLottos(amount);                
    this.printLottos(lottos);                               

    const winningNumbers = await this.readWinningNumbers(); 
    const bonusNumber = await this.readBonusNumber(winningNumbers); 

    const stats = this.scoreAll(lottos, winningNumbers, bonusNumber);
    this.printStats(stats, amount);
  }

  async readPurchaseAmount() {
    while (true) {
      try {
        const input = await Console.readLineAsync("구입금액을 입력해 주세요.\n");
        const n = Number(input);
        if (!Number.isInteger(n) || n <= 0 || n % 1000 !== 0) {
          throw new Error("[ERROR] 구입 금액은 1,000원 단위의 양의 정수여야 합니다.");
        }
        return n;
      } catch (e) {
        Console.print(e.message + "\n");
      }
    }
  }

  issueLottos(amount) {
    const count = amount / 1000;
    const lottos = [];
    Console.print(`${count}개를 구매했습니다.\n`);
    for (let i = 0; i < count; i += 1) {
      const nums = Random.pickUniqueNumbersInRange(1, 45, 6).sort((a, b) => a - b);
      lottos.push(new Lotto(nums));
    }
    return lottos;
  }

  printLottos(lottos) {
    lottos.forEach((lotto) => {
      const numbers = lotto.getNumbers();
      Console.print(`[${numbers.join(", ")}]\n`);
    });
  }

  async readWinningNumbers() {
    while (true) {
      try {
        const raw = await Console.readLineAsync("당첨 번호를 입력해 주세요.\n");
        return this.parseWinningNumbers(raw);
      } catch (e) {
        Console.print(e.message + "\n");
      }
    }
  }

  async readBonusNumber(winningNumbers) {
    while (true) {
      try {
        const raw = await Console.readLineAsync("보너스 번호를 입력해 주세요.\n");
        return this.parseBonusNumber(raw, winningNumbers);
      } catch (e) {
        Console.print(e.message + "\n");
      }
    }
  }

  parseWinningNumbers(input) {
    if (!input || typeof input !== "string") {
      throw new Error("[ERROR] 당첨 번호는 문자열로 입력해야 합니다.");
    }
    const parts = input.split(",").map((v) => v.trim()).filter(Boolean);
    if (parts.length !== 6) throw new Error("[ERROR] 당첨 번호는 6개여야 합니다.");
    const nums = parts.map((v) => {
      const n = Number(v);
      if (!Number.isInteger(n) || n < 1 || n > 45) {
        throw new Error("[ERROR] 로또 번호는 1부터 45 사이의 정수여야 합니다.");
      }
      return n;
    });
    if (new Set(nums).size !== 6) throw new Error("[ERROR] 당첨 번호는 중복될 수 없습니다.");
    return nums;
  }

  parseBonusNumber(input, winningNumbers) {
    const n = Number(input);
    if (!Number.isInteger(n) || n < 1 || n > 45) {
      throw new Error("[ERROR] 보너스 번호는 1부터 45 사이의 정수여야 합니다.");
    }
    if (winningNumbers.includes(n)) {
      throw new Error("[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.");
    }
    return n;
  }

  scoreAll(lottos, winningNumbers, bonus) {
    const winSet = new Set(winningNumbers);
    const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    let totalPrize = 0;

    lottos.forEach((lotto) => {
      const nums = lotto.getNumbers();
      const match = nums.filter((n) => winSet.has(n)).length;
      const hasBonus = nums.includes(bonus);
      const rank = this.judgeRank(match, hasBonus);
      if (rank) {
        counts[rank] += 1;
        totalPrize += this.prizeOf(rank);
      }
    });

    return { counts, totalPrize };
  }

  judgeRank(match, hasBonus) {
    if (match === 6) return 1;
    if (match === 5 && hasBonus) return 2;
    if (match === 5) return 3;
    if (match === 4) return 4;
    if (match === 3) return 5;
    return 0;
  }

  prizeOf(rank) {
    if (rank === 1) return 2000000000;
    if (rank === 2) return 30000000;
    if (rank === 3) return 1500000;
    if (rank === 4) return 50000;
    if (rank === 5) return 5000;
    return 0;
  }

  printStats(stats, amount) {
    const { counts, totalPrize } = stats;
    Console.print("당첨 통계\n");
    Console.print("---\n");
    Console.print(`3개 일치 (5,000원) - ${counts[5]}개\n`);
    Console.print(`4개 일치 (50,000원) - ${counts[4]}개\n`);
    Console.print(`5개 일치 (1,500,000원) - ${counts[3]}개\n`);
    Console.print(`5개 일치, 보너스 볼 일치 (30,000,000원) - ${counts[2]}개\n`);
    Console.print(`6개 일치 (2,000,000,000원) - ${counts[1]}개\n`);
    const rate = ((totalPrize / amount) * 100).toFixed(1);
    Console.print(`총 수익률은 ${rate}%입니다.\n`);
  }
}

export default App;