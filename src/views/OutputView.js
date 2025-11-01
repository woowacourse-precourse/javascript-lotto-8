import { Console } from '@woowacourse/mission-utils';
import PROMPT_MESSAGES from '../constants/promptMessages.js';
import LOTTO_CONFIG from '../constants/lottoConfig.js';

class OutputView {
  printIssuedLottos(lottos) {
    Console.print(`\n${lottos.length}개를 구매했습니다.`);
    for (const lottoNumbers of lottos) {
      Console.print(`[${lottoNumbers.getNumbers().join(', ')}]`);
    }
  }

  printWinningDetails(winningCounts, earningRate) {
    Console.print(PROMPT_MESSAGES.RESULT_HEADER);
    Console.print(
      `3개 일치 (${LOTTO_CONFIG.FIFTH_PRIZE_AMOUNT.toLocaleString()}원) - ${winningCounts[4]}개`
    );
    Console.print(
      `4개 일치 (${LOTTO_CONFIG.FOURTH_PRIZE_AMOUNT.toLocaleString()}원) - ${winningCounts[3]}개`
    );
    Console.print(
      `5개 일치 (${LOTTO_CONFIG.THIRD_PRIZE_AMOUNT.toLocaleString()}원) - ${winningCounts[2]}개`
    );
    Console.print(
      `5개 일치, 보너스 볼 일치 (${LOTTO_CONFIG.SECOND_PRIZE_AMOUNT.toLocaleString()}원) - ${winningCounts[1]}개`
    );
    Console.print(
      `6개 일치 (${LOTTO_CONFIG.FIRST_PRIZE_AMOUNT.toLocaleString()}원) - ${winningCounts[0]}개`
    );
    Console.print(`총 수익률은 ${earningRate.toLocaleString()}%입니다.`);
  }

  printErrorMessage(errorMessage) {
    Console.print(errorMessage);
  }
}

export default OutputView;
