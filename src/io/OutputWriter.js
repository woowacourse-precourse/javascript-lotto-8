import { Console } from "@woowacourse/mission-utils";

class OutputWriter {
  printPurchasedLottoNumber(number, lottos) {
    Console.print(`\n${number}개를 구매했습니다.`);
    for (const lotto of lottos) {
      const numbers = lotto.getLottoNumbers().join(", ");
      Console.print(`[${numbers}]`);
    }
  }

  printOutcome(lottoRecord, profitRate) {
    Console.print("당첨 통계");
    Console.print("---");
    Object.values(lottoRecord.getRecord()).forEach((item, idx) => {
      if (idx === 3) {
        Console.print(`${item.label}개 일치, 보너스 볼 일치 (${item.prize.toLocaleString()}원) - ${item.value}개`);
      } else {
        Console.print(`${item.label}개 일치 (${item.prize.toLocaleString()}원) - ${item.value}개`);
      }
    });
    Console.print(`총 수익률은 ${profitRate}%입니다.`);
  }
}

export default OutputWriter;
