import { Console } from "@woowacourse/mission-utils";
import Lotto from "./Lotto.js";

class App {
  async run() {
    try {
      // 사용자 입력 1 - 구입 금액
      const buyPrice = await Console.readLineAsync("구입금액을 입력해 주세요.");
      if (Number(buyPrice) % 1000 !== 0)
        throw new Error("[ERROR] 구입금액은 1,000원 단위로 작성해주세요.");
      if (isNaN(Number(buyPrice)))
        throw new Error("[ERROR] 구입금액은 숫자여야 합니다.");

      // 출력 1
      const lottoPaper = Number(buyPrice) / 1000;
      Console.print(`${lottoPaper}개를 구매했습니다.`);

      const lottos = [];
      for (let i = 0; i < lottoPaper; i++) {
        const lotto = new Lotto();
        lottos.push(lotto); // 이 부분이 없으면 최종적으로 마지막 번호 배열만 저장됨 (로또 번호 비교 불가)
        Console.print(`[${lotto.getNumbers().join(", ")}]`); // getter가 없으면 generateLottoNumArr를 두 번 호출하게 되어서 출력된 이후 랜덤 숫자가 바뀜
      }

      // 사용자 입력 2 - 당첨 번호, 보너스 번호
      const winningNum = await Console.readLineAsync(
        "당첨 번호를 입력해 주세요."
      );
      const winningNumArr = winningNum.split(",").map((num) => Number(num));
      if (winningNumArr.length !== 6)
        throw new Error("[ERROR]당첨 번호는 6개여야 합니다.");
      const hasDuplicate = new Set(winningNumArr).size !== winningNumArr.length;
      if (hasDuplicate)
        throw new Error("[ERROR]당첨 번호는 서로 다른 숫자여야 합니다.");
      winningNumArr.forEach((num) => {
        if (num < 1 || num > 45)
          throw new Error("[ERROR]당첨 번호는 1~45 사이의 숫자여야 합니다.");
        if (isNaN(num)) throw new Error("[ERROR]당첨 번호는 숫자여야 합니다.");
      });

      const bonusNum = await Console.readLineAsync(
        "보너스 번호를 입력해 주세요."
      );
      if (Number(bonusNum) < 1 || Number(bonusNum) > 45)
        throw new Error("[ERROR]보너스 번호는 1~45 사이의 숫자여야 합니다.");
      if (bonusNum.length !== 1 && bonusNum.length !== 2)
        throw new Error("[ERROR]보너스 번호는 1개여야 합니다.");
      if (isNaN(Number(bonusNum)))
        throw new Error("[ERROR]보너스 번호는 숫자여야 합니다.");

      // 조건 처리 2
      // 출력 2
      let rankCounts = {
        1: 0,
        2: 0,
        3: 0,
        4: 0,
        5: 0,
        0: 0,
      };

      const reward = {
        1: 2000000000,
        2: 30000000,
        3: 1500000,
        4: 50000,
        5: 5000,
        0: 0,
      };

      Console.print("당첨 통계");
      Console.print("---");
      for (const lotto of lottos) {
        const rank = lotto.compareLottoNum(winningNumArr, bonusNum);
        switch (rank) {
          case "1등":
            rankCounts[1]++;
            break;
          case "2등":
            rankCounts[2]++;
            break;
          case "3등":
            rankCounts[3]++;
            break;
          case "4등":
            rankCounts[4]++;
            break;
          case "5등":
            rankCounts[5]++;
            break;
          default:
            rankCounts[0]++;
        }
      }
      Console.print(`3개 일치 (5,000원) - ${rankCounts[5]}개`);
      Console.print(`4개 일치 (50,000원) - ${rankCounts[4]}개`);
      Console.print(`5개 일치 (1,500,000원) - ${rankCounts[3]}개`);
      Console.print(
        `5개 일치, 보너스 볼 일치 (30,000,000원) - ${rankCounts[2]}개`
      );
      Console.print(`6개 일치 (2,000,000,000원) - ${rankCounts[1]}개`);

      // 조건 처리 3
      let totalReward = 0;
      for (const key in rankCounts) {
        totalReward += rankCounts[key] * reward[key];
      }
      const rateOfReturn = ((totalReward / buyPrice) * 100).toFixed(1);
      Console.print(`총 수익률은 ${rateOfReturn}%입니다.`);
    } catch (error) {
      Console.print(error.message);
      throw error;
    }
  }
}

export default App;
