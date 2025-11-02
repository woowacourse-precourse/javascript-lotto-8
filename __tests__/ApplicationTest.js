import { MissionUtils } from '@woowacourse/mission-utils';
import App from '../src/App.js';
import LOTTO_CONFIG from '../src/constants/lottoConfig.js';
import ERROR_MESSAGES from '../src/constants/errorMessages.js';

const mockQuestions = (inputs) => {
  MissionUtils.Console.readLineAsync = jest.fn();
  MissionUtils.Console.readLineAsync.mockImplementation(() => {
    const input = inputs.shift();
    return Promise.resolve(input);
  });
};

const mockRandoms = (numbers) => {
  MissionUtils.Random.pickUniqueNumbersInRange = jest.fn();
  numbers.reduce((acc, number) => {
    return acc.mockReturnValueOnce(number);
  }, MissionUtils.Random.pickUniqueNumbersInRange);
};

const getLogSpy = () => {
  const logSpy = jest.spyOn(MissionUtils.Console, 'print');
  logSpy.mockClear();
  return logSpy;
};

const runApp = async (inputs, randoms = []) => {
  mockQuestions(inputs);
  if (randoms.length > 0) {
    mockRandoms(randoms);
  }
  const app = new App();
  await app.run();
};

const expectLogsContain = (logSpy, logs) => {
  logs.forEach((log) => {
    expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(log));
  });
};

describe('로또 통합 테스트', () => {
  beforeEach(() => {
    jest.restoreAllMocks();
  });

  describe('당첨 등수별 시나리오', () => {
    test.each([
      {
        rank: '1등',
        numbers: [1, 2, 3, 4, 5, 6],
        expectedLogs: [
          '1개를 구매했습니다.',
          `6개 일치 (${LOTTO_CONFIG.FIRST_PRIZE_AMOUNT.toLocaleString()}원) - 1개`,
          `총 수익률은 ${((LOTTO_CONFIG.FIRST_PRIZE_AMOUNT / 1000) * 100).toLocaleString()}%입니다.`,
        ],
      },
      {
        rank: '2등',
        numbers: [1, 2, 3, 4, 5, 7],
        expectedLogs: [
          '1개를 구매했습니다.',
          `5개 일치, 보너스 볼 일치 (${LOTTO_CONFIG.SECOND_PRIZE_AMOUNT.toLocaleString()}원) - 1개`,
          `총 수익률은 ${((LOTTO_CONFIG.SECOND_PRIZE_AMOUNT / 1000) * 100).toLocaleString()}%입니다.`,
        ],
      },
      {
        rank: '3등',
        numbers: [1, 2, 3, 4, 5, 8],
        expectedLogs: [
          `5개 일치 (${LOTTO_CONFIG.THIRD_PRIZE_AMOUNT.toLocaleString()}원) - 1개`,
          `총 수익률은 ${((LOTTO_CONFIG.THIRD_PRIZE_AMOUNT / 1000) * 100).toLocaleString()}%입니다.`,
        ],
      },
      {
        rank: '4등',
        numbers: [1, 2, 3, 4, 8, 9],
        expectedLogs: [
          `4개 일치 (${LOTTO_CONFIG.FOURTH_PRIZE_AMOUNT.toLocaleString()}원) - 1개`,
          `총 수익률은 ${((LOTTO_CONFIG.FOURTH_PRIZE_AMOUNT / 1000) * 100).toLocaleString()}%입니다.`,
        ],
      },
      {
        rank: '5등',
        numbers: [1, 2, 3, 8, 9, 10],
        expectedLogs: [
          `3개 일치 (${LOTTO_CONFIG.FIFTH_PRIZE_AMOUNT.toLocaleString()}원) - 1개`,
          `총 수익률은 ${((LOTTO_CONFIG.FIFTH_PRIZE_AMOUNT / 1000) * 100).toLocaleString()}%입니다.`,
        ],
      },
    ])('$rank 당첨 시 올바른 결과를 출력한다', async ({ numbers, expectedLogs }) => {
      const inputs = ['1000', '1,2,3,4,5,6', '7'];
      const logSpy = getLogSpy();

      await runApp(inputs, [numbers]);

      expectLogsContain(logSpy, expectedLogs);
    });

    test('당첨되지 않은 경우 모든 등수가 0개로 출력된다', async () => {
      const inputs = ['1000', '1,2,3,4,5,6', '7'];
      const logs = [
        `3개 일치 (${LOTTO_CONFIG.FIFTH_PRIZE_AMOUNT.toLocaleString()}원) - 0개`,
        `4개 일치 (${LOTTO_CONFIG.FOURTH_PRIZE_AMOUNT.toLocaleString()}원) - 0개`,
        `5개 일치 (${LOTTO_CONFIG.THIRD_PRIZE_AMOUNT.toLocaleString()}원) - 0개`,
        `5개 일치, 보너스 볼 일치 (${LOTTO_CONFIG.SECOND_PRIZE_AMOUNT.toLocaleString()}원) - 0개`,
        `6개 일치 (${LOTTO_CONFIG.FIRST_PRIZE_AMOUNT.toLocaleString()}원) - 0개`,
        '총 수익률은 0%입니다.',
      ];
      const logSpy = getLogSpy();

      await runApp(inputs, [[8, 9, 10, 11, 12, 13]]);

      expectLogsContain(logSpy, logs);
    });
  });

  describe('정상 동작 시나리오', () => {
    test('여러 로또를 구매하고 다양한 등수에 당첨된 결과를 출력한다', async () => {
      const inputs = ['5000', '1,2,3,4,5,6', '7'];
      const logs = [
        '5개를 구매했습니다.',
        `6개 일치 (${LOTTO_CONFIG.FIRST_PRIZE_AMOUNT.toLocaleString()}원) - 0개`,
        `5개 일치, 보너스 볼 일치 (${LOTTO_CONFIG.SECOND_PRIZE_AMOUNT.toLocaleString()}원) - 1개`,
        `5개 일치 (${LOTTO_CONFIG.THIRD_PRIZE_AMOUNT.toLocaleString()}원) - 0개`,
        `4개 일치 (${LOTTO_CONFIG.FOURTH_PRIZE_AMOUNT.toLocaleString()}원) - 0개`,
        `3개 일치 (${LOTTO_CONFIG.FIFTH_PRIZE_AMOUNT.toLocaleString()}원) - 2개`,
      ];
      const logSpy = getLogSpy();

      await runApp(inputs, [
        [1, 2, 3, 4, 6, 7],
        [1, 2, 3, 8, 9, 10],
        [1, 2, 3, 11, 12, 13],
        [14, 15, 16, 17, 18, 19],
        [20, 21, 22, 23, 24, 25],
      ]);

      expectLogsContain(logSpy, logs);
    });
  });

  describe('유효성 검사 예외 케이스', () => {
    describe('구매 금액 예외 처리', () => {
      test.each([
        {
          description: '비어있을 때',
          invalidInput: '',
          errorMessage: ERROR_MESSAGES.PURCHASE_AMOUNT_INPUT_EMPTY,
        },
        {
          description: '숫자가 아닐 때',
          invalidInput: 'abc',
          errorMessage: ERROR_MESSAGES.PURCHASE_AMOUNT_INPUT_NOT_NUMERIC,
        },
      ])('구매 금액이 $description 예외가 발생한다', async ({ invalidInput, errorMessage }) => {
        const inputs = [invalidInput];
        const logSpy = getLogSpy();

        await runApp(inputs, [[1, 2, 3, 4, 5, 6]]);

        expectLogsContain(logSpy, [errorMessage]);
      });
    });

    describe('당첨 번호 예외 처리', () => {
      test.each([
        {
          description: '비어있을 때',
          invalidInput: '',
          errorMessage: ERROR_MESSAGES.WINNING_NUMBERS_INPUT_EMPTY,
        },
        {
          description: '숫자가 아닌 값이 포함되어 있을 때',
          invalidInput: '1,2,3,4,5,a',
          errorMessage: ERROR_MESSAGES.WINNING_NUMBERS_INPUT_INVALID,
        },
        {
          description: '연속된 쉼표가 있을 때',
          invalidInput: '1,2,3,4,,5,6',
          errorMessage: ERROR_MESSAGES.WINNING_NUMBERS_INPUT_INVALID,
        },
        {
          description: '쉼표가 아닌 구분자를 사용했을 때',
          invalidInput: '1.2.3.4.5.6',
          errorMessage: ERROR_MESSAGES.WINNING_NUMBERS_INPUT_INVALID,
        },
      ])('당첨 번호가 $description 예외가 발생한다', async ({ invalidInput, errorMessage }) => {
        const inputs = ['1000', invalidInput];
        const logSpy = getLogSpy();

        await runApp(inputs, [[1, 2, 3, 4, 5, 6]]);

        expectLogsContain(logSpy, [errorMessage]);
      });
    });

    test('보너스 번호가 비어있을 때 예외가 발생한다', async () => {
      const inputs = ['1000', '1,2,3,4,5,6', ''];
      const logSpy = getLogSpy();

      await runApp(inputs, [[1, 2, 3, 4, 5, 6]]);

      expectLogsContain(logSpy, [ERROR_MESSAGES.BONUS_NUMBER_INPUT_EMPTY]);
    });
  });
});
