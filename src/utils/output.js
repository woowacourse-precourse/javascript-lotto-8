import { Console } from '@woowacourse/mission-utils';
import PROMPT_MESSAGES from '../constants/promptMessages.js';
import LOTTO_CONFIG from '../constants/lottoConfig.js';
import RANK from '../constants/rank.js';

export function printIssuedLottos(lottos) {
  Console.print(`\n${lottos.length}개를 구매했습니다.`);
  for (const lottoNumbers of lottos) {
    Console.print(`[${lottoNumbers.getNumbers().join(', ')}]`);
  }
}

export function printWinningDetails(winningCounts, earningRate) {
  Console.print(PROMPT_MESSAGES.RESULT_HEADER);
  Console.print(
    `3개 일치 (${LOTTO_CONFIG.FIFTH_PRIZE_AMOUNT.toLocaleString()}원) - ${winningCounts.get(RANK.FIFTH)}개`
  );
  Console.print(
    `4개 일치 (${LOTTO_CONFIG.FOURTH_PRIZE_AMOUNT.toLocaleString()}원) - ${winningCounts.get(RANK.FOURTH)}개`
  );
  Console.print(
    `5개 일치 (${LOTTO_CONFIG.THIRD_PRIZE_AMOUNT.toLocaleString()}원) - ${winningCounts.get(RANK.THIRD)}개`
  );
  Console.print(
    `5개 일치, 보너스 볼 일치 (${LOTTO_CONFIG.SECOND_PRIZE_AMOUNT.toLocaleString()}원) - ${winningCounts.get(RANK.SECOND)}개`
  );
  Console.print(
    `6개 일치 (${LOTTO_CONFIG.FIRST_PRIZE_AMOUNT.toLocaleString()}원) - ${winningCounts.get(RANK.FIRST)}개`
  );
  Console.print(`총 수익률은 ${earningRate.toLocaleString()}%입니다.`);
}

export function printErrorMessage(errorMessage) {
  Console.print(errorMessage);
}
