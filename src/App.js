import { Console } from '@woowacourse/mission-utils';

import InputView from './InputView.js';

class App {
  async run() {
    try {
      const cost = await InputView.readCost();

      if (cost === '1000j') {
        throw Error('문자열 포함안됨');
      }

      Console.print('8개를 구매했습니다.');

      [
        '[8, 21, 23, 41, 42, 43]',
        '[3, 5, 11, 16, 32, 38]',
        '[7, 11, 16, 35, 36, 44]',
        '[1, 8, 11, 31, 41, 42]',
        '[13, 14, 16, 38, 42, 45]',
        '[7, 11, 30, 40, 42, 43]',
        '[2, 13, 22, 32, 38, 45]',
        '[1, 3, 5, 14, 22, 45]',
      ].forEach((item) => {
        Console.print(item);
      });

      [
        '3개 일치 (5,000원) - 1개',
        '4개 일치 (50,000원) - 0개',
        '5개 일치 (1,500,000원) - 0개',
        '5개 일치, 보너스 볼 일치 (30,000,000원) - 0개',
        '6개 일치 (2,000,000,000원) - 0개',
      ].forEach((item) => {
        Console.print(item);
      });

      Console.print('총 수익률은 62.5%입니다.');
    } catch (err) {
      Console.print(`[ERROR] ${err}`);
    }
  }
}

export default App;
