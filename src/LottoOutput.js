import { Console } from "@woowacourse/mission-utils";

class LottoOutput {
  static printPurchaseResult(lottos) {
    Console.print("");
    Console.print(`${lottos.length}개를 구매했습니다.`);
    lottos.forEach((lotto) => {
      LottoOutput.printLottoNumbers(lotto);
    });
  }

  static printLottoNumbers(lotto) {
    const numbers = lotto.getNumbers();
    const formattedNumbers = LottoOutput.formatNumbers(numbers);
    Console.print(formattedNumbers);
  }

  static formatNumbers(numbers) {
    return `[${numbers.join(", ")}]`;
  }
}

export default LottoOutput;

