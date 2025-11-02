import { MissionUtils } from "@woowacourse/mission-utils";
import Lotto from "./Lotto.js";
import { parseBonusNum, parsePrice, parseWinNums } from "./InputValidator.js";

class App {
  async run() {
    let lottoPrice;
    while (true) {
      try {
        const inputPrice = await MissionUtils.Console.readLineAsync(
          "구입금액을 입력해 주세요. \n"
        );
        lottoPrice = parsePrice(inputPrice);
        break;
      } catch (error) {
        MissionUtils.Console.print(error.message);
      }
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
      const formattedNumbers = `[${lottos[i].getNumbers().join(", ")}]`;
      MissionUtils.Console.print(formattedNumbers);
    }

    let winNums;
    while (true) {
      try {
        const inputWinNum = await MissionUtils.Console.readLineAsync(
          "\n당첨 번호를 입력해 주세요. \n"
        );
        winNums = parseWinNums(inputWinNum);
        break;
      } catch (error) {
        MissionUtils.Console.print(error.message);
      }
    }

    let bonusNumber;
    while (true) {
      try {
        const inputBonus = await MissionUtils.Console.readLineAsync(
          "\n보너스 번호를 입력해 주세요. \n"
        );
        bonusNumber = parseBonusNum(inputBonus, winNums);
        break;
      } catch (error) {
        MissionUtils.Console.print(error.message);
      }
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
    const rate = ((result.totalPrize / lottoPrice) * 100).toFixed(1);

    this.printWinTotal(result, rate);
  }

  countMatchedNumbers(lottos, winNums, bonusNumber, winStandard) {
    let totalPrize = 0;

    for (let lotto of lottos) {
      const { matchCount, matchBonus } = this.countMatch(
        lotto.getNumbers(),
        winNums,
        bonusNumber
      );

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

  countMatch(lottoNumbers, winNums, bonusNumber) {
    let matchCount = lottoNumbers.filter((num) => winNums.includes(num)).length;
    let matchBonus = lottoNumbers.includes(bonusNumber);
    return { matchCount, matchBonus };
  }

  printWinTotal(result, rate) {
    const labels = [
      "3개 일치 (5,000원)",
      "4개 일치 (50,000원)",
      "5개 일치 (1,500,000원)",
      "5개 일치, 보너스 볼 일치 (30,000,000원)",
      "6개 일치 (2,000,000,000원)",
    ];

    MissionUtils.Console.print("\n당첨 통계");
    MissionUtils.Console.print("---");
    result.winStandard.forEach((rule, idx) => {
      MissionUtils.Console.print(`${labels[idx]} - ${rule.count}개`);
    });

    MissionUtils.Console.print(`총 수익률은 ${rate}%입니다.`);
  }
}

export default App;
