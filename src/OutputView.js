import { Console } from '@woowacourse/mission-utils';

class OutputView {
  static printCount(count) {
    Console.print(`${count}개를 구매했습니다.`);
  }

  static printNumbers(numbers) {
    numbers
      .map((nums) => `[${nums.join(', ')}]`)
      .forEach((item) => {
        Console.print(item);
      });
  }

  static printWinningResults(winningResults) {
    const winningResultMessages = [
      (winningResult) => `3개 일치 (5,000원) - ${winningResult}개`,
      (winningResult) => `4개 일치 (50,000원) - ${winningResult}개`,
      (winningResult) => `5개 일치 (1,500,000원) - ${winningResult}개`,
      (winningResult) => `5개 일치, 보너스 볼 일치 (30,000,000원) - ${winningResult}개`,
      (winningResult) => `6개 일치 (2,000,000,000원) - ${winningResult}개`,
    ];

    winningResults
      .map((winningResult, index) => winningResultMessages[index](winningResult))
      .forEach((item) => {
        Console.print(item);
      });
  }

  static printReturnOnInvestment(returnOnInvestment) {
    Console.print(`총 수익률은 ${returnOnInvestment}%입니다.`);
  }
}

export default OutputView;
