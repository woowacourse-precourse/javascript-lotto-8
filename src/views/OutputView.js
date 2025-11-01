import { MissionUtils } from "@woowacourse/mission-utils";
import { INTRO_MESSAGE } from "../constants/index.js";

const OutputView = {
  printEmptyLine() {
    MissionUtils.Console.print("");
  },

  printIssueLottoTicket(count, lottoTicket) {
    MissionUtils.Console.print(`${INTRO_MESSAGE.ISSUE_COUNT(count)}`);
    lottoTicket.forEach((lotto) => {
      const numbers = lotto.getNumbers();
      MissionUtils.Console.print(numbers);
    });
    this.printEmptyLine();
  },

  printWinningResult() {
    MissionUtils.Console.print("");
  },

  printReturnOnInvestment() {
    MissionUtils.Console.print("");
  },

  printError(errorMessage) {
    MissionUtils.Console.print(errorMessage);
  },
};

export default OutputView;
