import { MissionUtils } from "@woowacourse/mission-utils";
import { INTRO_MESSAGE } from "../constants/index.js";

const OutputView = {
  printIssueLottoTicket(count, lottoTicket) {
    MissionUtils.Console.print(`${INTRO_MESSAGE.ISSUE_COUNT(count)}`);
    lottoTicket.forEach((lotto) => {
      const numbers = lotto.getNumbers();
      MissionUtils.Console.print(`[${numbers.join(", ")}]`);
    });
  },

  printWinningResult(rank) {
    MissionUtils.Console.print(INTRO_MESSAGE.WINNING_TITLE);
    MissionUtils.Console.print(INTRO_MESSAGE.RANK_FIFTH(rank.fifth));
    MissionUtils.Console.print(INTRO_MESSAGE.RANK_FOURTH(rank.fourth));
    MissionUtils.Console.print(INTRO_MESSAGE.RANK_THIRD(rank.third));
    MissionUtils.Console.print(INTRO_MESSAGE.RANK_SECOND(rank.second));
    MissionUtils.Console.print(INTRO_MESSAGE.RANK_FIRST(rank.first));
  },

  printReturnOnInvestment(returnOnInvestment) {
    MissionUtils.Console.print(
      INTRO_MESSAGE.RETURN_ON_INVESTMENT(returnOnInvestment)
    );
  },

  printError(errorMessage) {
    MissionUtils.Console.print(errorMessage);
  },
};

export default OutputView;
