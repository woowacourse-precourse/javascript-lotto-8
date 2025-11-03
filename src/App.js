import { Console, Random } from "@woowacourse/mission-utils";
import Lotto from "./Lotto.js";

class App {
  async run() {
    const amount = await this.readPurchaseAmount();         
    const lottos = this.issueLottos(amount);                
    this.printLottos(lottos);                              
    const winningNumbers = await this.readWinningNumbers(); 
    const bonusNumber = await this.readBonusNumber(winningNumbers);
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
      const lotto = new Lotto(nums); 
      lottos.push(lotto);
    }
    return lottos;
  }

  printLottos(lottos) {
    lottos.forEach((lotto) => {
      const numbers = lotto.getNumbers ? lotto.getNumbers() : []; 
      Console.print(`[${numbers.join(", ")}]\n`);
    });
  }

  async readWinningNumbers() {
    while (true) {
      try {
        const raw = await Console.readLineAsync("당첨 번호를 입력해 주세요.\n");
        const nums = this.parseWinningNumbers(raw);
        return nums;
      } catch (e) {
        Console.print(e.message + "\n");
      }
    }
  }

  async readBonusNumber(winningNumbers) {
    while (true) {
      try {
        const raw = await Console.readLineAsync("보너스 번호를 입력해 주세요.\n");
        const num = this.parseBonusNumber(raw, winningNumbers);
        return num;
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

    const set = new Set(nums);
    if (set.size !== 6) throw new Error("[ERROR] 당첨 번호는 중복될 수 없습니다.");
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
}

export default App;