import { MissionUtils } from "@woowacourse/mission-utils";

const OutputView = {
  printEmptyLine() {
    MissionUtils.Console.print("\n");
  },

  printInputAmountPrompt() {
    MissionUtils.Console.print("");
  },

  printIssueLottoTickets() {
    MissionUtils.Console.print("");
  },

  printInputWinninNumbersPrompt() {
    MissionUtils.Console.print("");
  },

  printInputPrompt() {
    MissionUtils.Console.print("");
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
