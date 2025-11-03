import { Console } from "@woowacourse/mission-utils";
import { PRIZES } from "../model/Rank.js";

const OutputView = {
  printLottoBundle(lottoBundle) {
    this.printLineBreak();

    Console.print(`${lottoBundle.size()}개를 구매했습니다.`);

    lottoBundle.forEach((lotto) =>
      Console.print(`[${lotto.getNumbers().join(", ")}]`)
    );

    this.printLineBreak();
  },

  printResult(rankCounts) {
    this.printLineBreak();

    Console.print("당첨 통계");
    Console.print("---");

    Object.entries(rankCounts)
      .sort(([a], [b]) => b - a)
      .forEach(([rank, count]) => {
        const prize = PRIZES[rank].toLocaleString("ko-KR");
        switch (Number(rank)) {
          case 5:
            Console.print(`3개 일치 (${prize}원) - ${count}개`);
            break;
          case 4:
            Console.print(`4개 일치 (${prize}원) - ${count}개`);
            break;
          case 3:
            Console.print(`5개 일치 (${prize}원) - ${count}개`);
            break;
          case 2:
            Console.print(`5개 일치, 보너스 볼 일치 (${prize}원) - ${count}개`);
            break;
          case 1:
            Console.print(`6개 일치 (${prize}원) - ${count}개`);
            break;
        }
      });
  },

  printProfitRate(profitRate) {
    Console.print(`총 수익률은 ${profitRate}%입니다.`);
  },

  printLineBreak() {
    Console.print("");
  },
};

export default OutputView;
