import App from "../src/App.js";
import { MissionUtils } from "@woowacourse/mission-utils";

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
  const logSpy = jest.spyOn(MissionUtils.Console, "print");
  logSpy.mockClear();
  return logSpy;
};

const runTotalTest = async (randoms, inputs, expectedLogs) => {
  // given
  const logSpy = getLogSpy();
  mockRandoms(randoms);
  mockQuestions(inputs);

  // when
  const app = new App();
  await app.run();

  // then
  expectedLogs.forEach((log) => {
    expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(log));
  });
};

const runException = async (inputs) => {
  // given
  const logSpy = getLogSpy();

  const RANDOM_NUMBERS_TO_END = [1, 2, 3, 4, 5, 6];

  mockRandoms([RANDOM_NUMBERS_TO_END]);
  mockQuestions(inputs);

  // when
  const app = new App();
  await app.run();

  // then
  expect(logSpy).toHaveBeenCalledWith(expect.stringContaining("[ERROR]"));
};

describe("로또 테스트", () => {
  beforeEach(() => {
    jest.restoreAllMocks();
  });
  describe("통합 테스트", () => {
    test("8장 구매, 5등 1개", async () => {
      const randoms = [
        [8, 21, 23, 41, 42, 43],
        [3, 5, 11, 16, 32, 38],
        [7, 11, 16, 35, 36, 44],
        [1, 8, 11, 31, 41, 42],
        [13, 14, 16, 38, 42, 45],
        [7, 11, 30, 40, 42, 43],
        [2, 13, 22, 32, 38, 45],
        [1, 3, 5, 14, 22, 45],
      ];
      const inputs = ["8000", "1,2,3,4,5,6", "7"];
      const expectedLogs = [
        "8개를 구매했습니다.",
        "[8, 21, 23, 41, 42, 43]",
        "[3, 5, 11, 16, 32, 38]",
        "[7, 11, 16, 35, 36, 44]",
        "[1, 8, 11, 31, 41, 42]",
        "[13, 14, 16, 38, 42, 45]",
        "[7, 11, 30, 40, 42, 43]",
        "[2, 13, 22, 32, 38, 45]",
        "[1, 3, 5, 14, 22, 45]",
        "3개 일치 (5,000원) - 1개",
        "4개 일치 (50,000원) - 0개",
        "5개 일치 (1,500,000원) - 0개",
        "5개 일치, 보너스 볼 일치 (30,000,000원) - 0개",
        "6개 일치 (2,000,000,000원) - 0개",
        "총 수익률은 62.5%입니다.",
      ];

      await runTotalTest(randoms, inputs, expectedLogs);
    });

    test("1장 구매, 0개 당첨", async () => {
      const randoms = [[10, 11, 12, 13, 14, 15]];
      const inputs = ["1000", "1,2,3,4,5,6", "7"];
      const expectedLogs = [
        "1개를 구매했습니다.",
        "[10, 11, 12, 13, 14, 15]",
        "3개 일치 (5,000원) - 0개",
        "4개 일치 (50,000원) - 0개",
        "5개 일치 (1,500,000원) - 0개",
        "5개 일치, 보너스 볼 일치 (30,000,000원) - 0개",
        "6개 일치 (2,000,000,000원) - 0개",
        "총 수익률은 0.0%입니다.",
      ];

      await runTotalTest(randoms, inputs, expectedLogs);
    });
  });
  describe("예외 입력 테스트", () => {
    test("금액 단계 예외 입력", async () => {
      const inputs = ["1000j", "1000", "1,2,3,4,5,6", "7"];
      await runException(inputs);
    });

    test("당첨 번호 단계 예외 입력", async () => {
      const inputs = ["1000", "1,2,a,4,5,6", "1,2,3,4,5,6", "7"];
      await runException(inputs);
    });

    test("보너스 번호 단계 예외 입력", async () => {
      const inputs = ["1000", "1,2,3,4,5,6", "4", "7"];
      await runException(inputs);
    });
  });
});
