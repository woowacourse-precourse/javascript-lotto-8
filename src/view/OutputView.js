import { Console } from "@woowacourse/mission-utils";

const OutputView = {
  printLottoBundle(lottoBundle) {
    this.printLineBreak();

    Console.print(`${lottoBundle.size()}개를 구매했습니다.`);

    lottoBundle.forEach((lotto) => Console.print(lotto.getNumbers()));

    this.printLineBreak();
  },

  printLineBreak() {
    Console.print("");
  },
};

export default OutputView;
