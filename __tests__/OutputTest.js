import Lotto from '../src/Lotto.js';
import Output from '../src/Output.js';
import { MissionUtils } from '@woowacourse/mission-utils';

const getLogSpy = () => {
  const logSpy = jest.spyOn(MissionUtils.Console, 'print');
  logSpy.mockClear();
  return logSpy;
};

describe('Output 클래스 테스트', () => {
  describe('printLottos() 테스트', () => {
    test('로또 개수와 각 번호를 형식에 맞게 출력해야 한다.', () => {
      const logSpy = getLogSpy();

      const lottos = [new Lotto([1, 2, 3, 4, 5, 6]), new Lotto([7, 8, 9, 10, 11, 12])];

      Output.printLottos(lottos);

      const logs = ['2개를 구매했습니다.', '[1, 2, 3, 4, 5, 6]', '[7, 8, 9, 10, 11, 12]'];

      expect(logSpy).toHaveBeenCalledTimes(logs.length);

      logs.forEach((log, index) => {
        expect(logSpy.mock.calls[index][0]).toBe(log);
      });
    });
  });

  describe('printWinningStatistics() 테스트', () => {
    test('등수별 메시지와 당첨 개수를 출력해야 한다.', () => {
      const logSpy = getLogSpy();

      const winningRecords = { 5: 1, 4: 0, 3: 0, 2: 0, 1: 0 };

      const profitRate = '62.5%';

      Output.printWinningStatistics(winningRecords, profitRate);

      const logs = [
        '당첨 통계',
        '---',
        '3개 일치 (5,000원) - 1개',
        '4개 일치 (50,000원) - 0개',
        '5개 일치 (1,500,000원) - 0개',
        '5개 일치, 보너스 볼 일치 (30,000,000원) - 0개',
        '6개 일치 (2,000,000,000원) - 0개',
        `총 수익률은 ${profitRate}입니다.`,
      ];

      expect(logSpy).toHaveBeenCalledTimes(logs.length);

      logs.forEach((log, index) => {
        expect(logSpy.mock.calls[index][0]).toBe(log);
      });
    });
  });
});
