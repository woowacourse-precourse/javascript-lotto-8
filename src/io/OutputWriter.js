import { Console } from "@woowacourse/mission-utils";

class OutputWriter {
  printPurchasedLottoNumber(number, lottos) {
    Console.print(`\n${number}개를 구매했습니다.`);
    for (const lotto of lottos) {
      Console.print(lotto.getLottoNumbers());
    }
  }
}

export default OutputWriter;
