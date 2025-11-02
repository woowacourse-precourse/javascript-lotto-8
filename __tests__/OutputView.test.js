import { MissionUtils } from '@woowacourse/mission-utils';

const mockRandoms = (numbers) => {
  MissionUtils.Random.pickUniqueNumbersInRange = jest.fn();
  numbers.reduce((acc, number) => {
    return acc.mockReturnValueOnce(number);
  }, MissionUtils.Random.pickUniqueNumbersInRange);
};

const getLogSpy = () => {
  const logSpy = jest.spyOn(MissionUtils.Console, "print");
  logSpy.mockClear();
  return logSpy;
};

describe('출력 테스트', () => {
    test('구매한 로또를 출력합니다.', () => {
        const logSpy = getLogSpy();
        const logs = [
            '8개를 구매했습니다.',
            '[8, 21, 23, 41, 42, 43]',
            '[3, 5, 11, 16, 32, 38]',
            '[7, 11, 16, 35, 36, 44]',
            '[1, 8, 11, 31, 41, 42]',
            '[13, 14, 16, 38, 42, 45]',
            '[7, 11, 30, 40, 42, 43]',
            '[2, 13, 22, 32, 38, 45]',
            '[1, 3, 5, 14, 22, 45]',

        ];
        const numbersData = [
            [8, 21, 23, 41, 42, 43],
            [3, 5, 11, 16, 32, 38],
            [7, 11, 16, 35, 36, 44],
            [1, 8, 11, 31, 41, 42],
            [13, 14, 16, 38, 42, 45],
            [7, 11, 30, 40, 42, 43],
            [2, 13, 22, 32, 38, 45],
            [1, 3, 5, 14, 22, 45],
        ];

        OutputView.printGame(numbersData);

        logs.forEach((log) => {
            expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(log));
        });
    }),

    test('당첨 통계를 출력합니다.', () => {
        const logSpy = getLogSpy();
        const logs = [
            '당첨 통계',
            '---',
            '3개 일치 (5,000원) - 1개',
            '4개 일치 (50,000원) - 0개',
            '5개 일치 (1,500,000원) - 0개',
            '5개 일치, 보너스 볼 일치 (30,000,000원) - 0개',
            '6개 일치 (2,000,000,000원) - 0개',
            '총 수익률은 62.5%입니다.',
        ];
        const result = {
            '3': 1,
            '4': 0,
            '5': 0,
            '5-1': 0,
            '6': 0,
        };
        const percent = 62.5;
        OutputView.printResult(result, percent);

        logs.forEach((log) => {
            expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(log));
        });
    })
})