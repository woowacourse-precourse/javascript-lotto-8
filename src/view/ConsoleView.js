import { Console } from '@woowacourse/mission-utils';

export function printPurchaseAmountGuide() {
  Console.print('구입금액을 입력해 주세요.');
}

export function printTickets(tickets) {
  Console.print(`${tickets.length}개를 구매했습니다.`);
  tickets.forEach(nums => Console.print(`[${nums.join(', ')}]`));
  Console.print('\n');
}

export function printWinningNumbersGuide() {
  Console.print('당첨 번호를 입력해 주세요.');
}

export function printBonusNumberGuide() {
  Console.print('보너스 번호를 입력해 주세요.');
}

export function printResult(stats, profit) {
  Console.print('당첨 통계\n---');
  Console.print(`3개 일치 (5,000원) - ${stats.FIFTH}개`);
  Console.print(`4개 일치 (50,000원) - ${stats.FOURTH}개`);
  Console.print(`5개 일치 (1,500,000원) - ${stats.THIRD}개`);
  Console.print(`5개 일치, 보너스 볼 일치 (30,000,000원) - ${stats.SECOND}개`);
  Console.print(`6개 일치 (2,000,000,000원) - ${stats.FIRST}개`);
  Console.print(`총 수익률은 ${profit.toFixed(1)}%입니다.\n`);
}

export function printError(msg) {
  Console.print(`${msg}\n`);
}
