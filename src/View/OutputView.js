import { MissionUtils } from '@woowacourse/mission-utils';

// 당첨 통계 메시지
const RESULT_MESSAGES = {
  5: '3개 일치 (5,000원)',
  4: '4개 일치 (50,000원)',
  3: '5개 일치 (1,500,000원)',
  2: '5개 일치, 보너스 볼 일치 (30,000,000원)',
  1: '6개 일치 (2,000,000,000원)',
};

const OutputView = {
  printLottoCounts(count) {
    MissionUtils.Console.print(`\n${count}개를 구매했습니다.`);
  },

  printLottoTickets(tickets) {
    tickets.forEach((numbers) => {
      MissionUtils.Console.print(`[${numbers.join(', ')}]`);
    });
  },

  printWinResults(results, profitRate) {
    MissionUtils.Console.print('\n당첨 통계');
    MissionUtils.Console.print('---');
    
    // 당첨 통계 출력 (5등부터 1등 순서로)
    MissionUtils.Console.print(`${RESULT_MESSAGES[5]} - ${results[5] || 0}개`);
    MissionUtils.Console.print(`${RESULT_MESSAGES[4]} - ${results[4] || 0}개`);
    MissionUtils.Console.print(`${RESULT_MESSAGES[3]} - ${results[3] || 0}개`);
    MissionUtils.Console.print(`${RESULT_MESSAGES[2]} - ${results[2] || 0}개`);
    MissionUtils.Console.print(`${RESULT_MESSAGES[1]} - ${results[1] || 0}개`);

    // 총 수익률 출력
    MissionUtils.Console.print(`총 수익률은 ${profitRate}%입니다.`);
  },
};

export default OutputView;