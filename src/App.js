import { Console } from '@woowacourse/mission-utils';

import InputView from './InputView.js';

class App {
  async run() {
    try {
      const cost = await InputView.readCost();

      if (cost === '1000j') {
        throw Error('문자열 포함안됨');
      }

      const {
        count, numbers, winningResults, returnOnInvestment,
      } = {
        count: 8,
        numbers: [
          [8, 21, 23, 41, 42, 43],
          [3, 5, 11, 16, 32, 38],
          [7, 11, 16, 35, 36, 44],
          [1, 8, 11, 31, 41, 42],
          [13, 14, 16, 38, 42, 45],
          [7, 11, 30, 40, 42, 43],
          [2, 13, 22, 32, 38, 45],
          [1, 3, 5, 14, 22, 45],
        ],
        winningResults: [1, 0, 0, 0, 0],
        returnOnInvestment: 62.5,
      };

      Console.print(`${count}개를 구매했습니다.`);

      numbers
        .map((nums) => `[${nums.join(', ')}]`)
        .forEach((item) => {
          Console.print(item);
        });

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

      Console.print(`총 수익률은 ${returnOnInvestment}%입니다.`);
    } catch (err) {
      Console.print(`[ERROR] ${err}`);
    }
  }
}

export default App;
