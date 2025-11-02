import { Console } from '@woowacourse/mission-utils';
import PROMPT_MESSAGES from '../constants/promptMessages.js';
import LOTTO_CONFIG from '../constants/lottoConfig.js';
import RANK from '../constants/rank.js';

const RANK_DISPLAY = Object.freeze({
  [RANK.FIFTH]: { match: '3개 일치', prize: LOTTO_CONFIG.FIFTH_PRIZE_AMOUNT },
  [RANK.FOURTH]: { match: '4개 일치', prize: LOTTO_CONFIG.FOURTH_PRIZE_AMOUNT },
  [RANK.THIRD]: { match: '5개 일치', prize: LOTTO_CONFIG.THIRD_PRIZE_AMOUNT },
  [RANK.SECOND]: { match: '5개 일치, 보너스 볼 일치', prize: LOTTO_CONFIG.SECOND_PRIZE_AMOUNT },
  [RANK.FIRST]: { match: '6개 일치', prize: LOTTO_CONFIG.FIRST_PRIZE_AMOUNT },
});

export function printIssuedLottos(lottos) {
  Console.print(`\n${lottos.length}개를 구매했습니다.`);
  for (const lottoNumbers of lottos) {
    Console.print(`[${lottoNumbers.getNumbers().join(', ')}]`);
  }
}

export function printWinningDetails(winningCounts, earningRate) {
  Console.print(PROMPT_MESSAGES.RESULT_HEADER);

  [RANK.FIFTH, RANK.FOURTH, RANK.THIRD, RANK.SECOND, RANK.FIRST].forEach((rank) => {
    const { match, prize } = RANK_DISPLAY[rank];
    Console.print(`${match} (${prize.toLocaleString()}원) - ${winningCounts.get(rank)}개`);
  });

  Console.print(`총 수익률은 ${earningRate.toLocaleString()}%입니다.`);
}

export function printErrorMessage(errorMessage) {
  Console.print(errorMessage);
}
