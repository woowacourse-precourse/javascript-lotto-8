import { MissionUtils } from "@woowacourse/mission-utils";
import Lotto from "./Lotto.js";

class App {
  async run() {
    let inputPrice = await MissionUtils.Console.readLineAsync(
      "구입금액을 입력해 주세요. \n"
    );

    const lottoPrice = Number(inputPrice);

    if (isNaN(lottoPrice)) {
      throw new Error("[ERROR] 숫자를 입력해야 합니다.");
    }
    if (!Number.isInteger(lottoPrice) || lottoPrice <= 0) {
      throw new Error("[ERROR] 구입 금액은 양의 정수여야 합니다.");
    }
    if (lottoPrice % 1000 !== 0) {
      throw new Error("[ERROR] 구입 금액은 1,000원 단위로 입력해야 합니다.");
    }

    const lottoCount = lottoPrice / 1000;
    const lottos = [];

    for (let i = 0; i < lottoCount; i++) {
      const numbers = MissionUtils.Random.pickUniqueNumbersInRange(
        1,
        45,
        6
      ).sort((a, b) => a - b);
      lottos.push(new Lotto(numbers));
    }

    MissionUtils.Console.print(`\n${lottoCount}개를 구매했습니다.`);
    for (let i = 0; i < lottoCount; i++) {
      MissionUtils.Console.print(lottos[i].getNumbers());
    }

    let inputWinNum = await MissionUtils.Console.readLineAsync(
      "\n당첨 번호를 입력해 주세요. \n"
    );

    const rawNums = inputWinNum.split(",").map((num) => num.trim());

    if (rawNums.length === 1) {
      throw new Error("[ERROR] 쉼표로 구분해주세요.");
    }

    if (rawNums.some((num) => num === "")) {
      throw new Error("[ERROR] 빈 값이 있습니다.");
    }

    const winNums = rawNums.map(Number);

    if (winNums.length !== 6) {
      throw new Error("[ERROR] 당첨 번호는 6개여야 합니다.");
    }

    if (winNums.some(isNaN)) {
      throw new Error("[ERROR] 숫자로 입력해야 합니다.");
    }

    if (winNums.some((num) => num < 1 || num > 45)) {
      throw new Error("[ERROR] 번호는 1~45 범위여야 합니다.");
    }

    if (new Set(winNums).size !== winNums.length) {
      throw new Error("[ERROR] 중복된 번호가 있습니다.");
    }

    let inputBonus = await MissionUtils.Console.readLineAsync(
      "\n보너스 번호를 입력해 주세요. \n"
    );
    const bonusNumber = Number(inputBonus);

    if (isNaN(bonusNumber)) {
      throw new Error("[ERROR] 숫자를 입력해야 합니다.");
    }

    if (bonusNumber < 1 || bonusNumber > 45) {
      throw new Error("[ERROR] 번호는 1~45 범위여야 합니다.");
    }

    if (winNums.includes(bonusNumber)) {
      throw new Error("[ERROR] 보너스는 당첨 번호와 중복되면 안됩니다.");
    }

    const winStandard = [
      { match: 3, bonus: false, prize: 5000, count: 0 },
      { match: 4, bonus: false, prize: 50000, count: 0 },
      { match: 5, bonus: false, prize: 1500000, count: 0 },
      { match: 5, bonus: true, prize: 30000000, count: 0 },
      { match: 6, bonus: false, prize: 2000000000, count: 0 },
    ];

    const result = this.countMatchedNumbers(
      lottos,
      winNums,
      bonusNumber,
      winStandard
    );

    const rate = (result.totalPrize / lottoPrice * 100).toFixed(1);

    this.printWinTotal(result, rate);
  }

  countMatchedNumbers(lottos, winNums, bonusNumber, winStandard) {
    let totalPrize = 0;

    for (let lotto of lottos) {
      let matchCount = 0;
      let matchBonus = false;
      const nums = lotto.getNumbers();

      for (let num of nums) {
        if (winNums.includes(num)) matchCount++;
        if (bonusNumber === num) matchBonus = true;
      }

      const matched = winStandard.find(
        (rule) => rule.match === matchCount && rule.bonus === matchBonus
      );

      if (matched) {
        matched.count++;
        totalPrize += matched.prize;
      }
    }

    return { winStandard, totalPrize };
  }

  printWinTotal(result, rate) {
    MissionUtils.Console.print("\n당첨 통계");
    MissionUtils.Console.print("---");
    MissionUtils.Console.print(`3개 일치 (5,000원) - ${result.winStandard[0].count}개`);
    MissionUtils.Console.print(`4개 일치 (50,000원) - ${result.winStandard[1].count}개`);
    MissionUtils.Console.print(`5개 일치 (1,500,000원) - ${result.winStandard[2].count}개`);
    MissionUtils.Console.print(`5개 일치, 보너스 볼 일치 (30,000,000원) - ${result.winStandard[3].count}개`);
    MissionUtils.Console.print(`6개 일치 (2,000,000,000원) - ${result.winStandard[4].count}개`);
    MissionUtils.Console.print(`총 수익률은 ${rate}%입니다.`);
  }
}

export default App;
