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

const runException = async (input) => {
  // given
  const logSpy = getLogSpy();

  const RANDOM_NUMBERS_TO_END = [1, 2, 3, 4, 5, 6];
  const INPUT_NUMBERS_TO_END = ["1000", "1,2,3,4,5,6", "7"];

  mockRandoms([RANDOM_NUMBERS_TO_END]);
  mockQuestions([input, ...INPUT_NUMBERS_TO_END]);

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

  test("기능 테스트", async () => {
    // given
    const logSpy = getLogSpy();

    mockRandoms([
      [8, 21, 23, 41, 42, 43],
      [3, 5, 11, 16, 32, 38],
      [7, 11, 16, 35, 36, 44],
      [1, 8, 11, 31, 41, 42],
      [13, 14, 16, 38, 42, 45],
      [7, 11, 30, 40, 42, 43],
      [2, 13, 22, 32, 38, 45],
      [1, 3, 5, 14, 22, 45],
    ]);
    mockQuestions(["8000", "1,2,3,4,5,6", "7"]);

    // when
    const app = new App();
    await app.run();

    // then
    const logs = [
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

    logs.forEach((log) => {
      expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(log));
    });
  });

  test("예외 테스트", async () => {
    await runException("1000j");
  });

  // 구입 금액 예외 테스트
  test("구입 금액이 1000원 단위가 아니면 예외가 발생한다.", async () => {
    await runException("1500");
  });

  test("구입 금액이 0원이면 예외가 발생한다.", async () => {
    await runException("0");
  });

  test("구입 금액이 음수면 예외가 발생한다.", async () => {
    await runException("-1000");
  });

  test("구입 금액이 빈 문자열이면 예외가 발생한다.", async () => {
    await runException("");
  });

  test("구입 금액에 문자가 포함되면 예외가 발생한다.", async () => {
    await runException("1000원");
  });

  // 당첨 번호 예외 테스트
  test("당첨 번호가 6개가 아니면 예외가 발생한다.", async () => {
    const logSpy = getLogSpy();
    const RANDOM_NUMBERS = [1, 2, 3, 4, 5, 6];

    mockRandoms([RANDOM_NUMBERS]);
    mockQuestions(["1000", "1,2,3,4,5", "7"]);

    const app = new App();
    await app.run();

    expect(logSpy).toHaveBeenCalledWith(expect.stringContaining("[ERROR]"));
  });

  test("당첨 번호에 중복이 있으면 예외가 발생한다.", async () => {
    const logSpy = getLogSpy();
    const RANDOM_NUMBERS = [1, 2, 3, 4, 5, 6];

    mockRandoms([RANDOM_NUMBERS]);
    mockQuestions(["1000", "1,2,3,4,5,5", "7"]);

    const app = new App();
    await app.run();

    expect(logSpy).toHaveBeenCalledWith(expect.stringContaining("[ERROR]"));
  });

  test("당첨 번호가 1~45 범위를 벗어나면 예외가 발생한다.", async () => {
    const logSpy = getLogSpy();
    const RANDOM_NUMBERS = [1, 2, 3, 4, 5, 6];

    mockRandoms([RANDOM_NUMBERS]);
    mockQuestions(["1000", "1,2,3,4,5,46", "7"]);

    const app = new App();
    await app.run();

    expect(logSpy).toHaveBeenCalledWith(expect.stringContaining("[ERROR]"));
  });

  test("당첨 번호에 0이 포함되면 예외가 발생한다.", async () => {
    const logSpy = getLogSpy();
    const RANDOM_NUMBERS = [1, 2, 3, 4, 5, 6];

    mockRandoms([RANDOM_NUMBERS]);
    mockQuestions(["1000", "0,1,2,3,4,5", "7"]);

    const app = new App();
    await app.run();

    expect(logSpy).toHaveBeenCalledWith(expect.stringContaining("[ERROR]"));
  });

  // 보너스 번호 예외 테스트
  test("보너스 번호가 숫자가 아니면 예외가 발생한다.", async () => {
    const logSpy = getLogSpy();
    const RANDOM_NUMBERS = [1, 2, 3, 4, 5, 6];

    mockRandoms([RANDOM_NUMBERS]);
    mockQuestions(["1000", "1,2,3,4,5,6", "a"]);

    const app = new App();
    await app.run();

    expect(logSpy).toHaveBeenCalledWith(expect.stringContaining("[ERROR]"));
  });

  test("보너스 번호가 1~45 범위를 벗어나면 예외가 발생한다.", async () => {
    const logSpy = getLogSpy();
    const RANDOM_NUMBERS = [1, 2, 3, 4, 5, 6];

    mockRandoms([RANDOM_NUMBERS]);
    mockQuestions(["1000", "1,2,3,4,5,6", "50"]);

    const app = new App();
    await app.run();

    expect(logSpy).toHaveBeenCalledWith(expect.stringContaining("[ERROR]"));
  });

  test("보너스 번호가 당첨 번호와 중복되면 예외가 발생한다.", async () => {
    const logSpy = getLogSpy();
    const RANDOM_NUMBERS = [1, 2, 3, 4, 5, 6];

    mockRandoms([RANDOM_NUMBERS]);
    mockQuestions(["1000", "1,2,3,4,5,6", "3"]);

    const app = new App();
    await app.run();

    expect(logSpy).toHaveBeenCalledWith(expect.stringContaining("[ERROR]"));
  });

  test("5개 일치 시 3등 당첨 결과를 정확히 계산한다.", async () => {
    const logSpy = getLogSpy();

    mockRandoms([
      [1, 2, 3, 4, 5, 10], // 5개 일치 (보너스 불일치)
    ]);
    mockQuestions(["1000", "1,2,3,4,5,6", "7"]);

    const app = new App();
    await app.run();

    expect(logSpy).toHaveBeenCalledWith(
      expect.stringContaining("5개 일치 (1,500,000원) - 1개")
    );
  });

  test("5개 일치 + 보너스 일치 시 2등 당첨 결과를 정확히 계산한다.", async () => {
    const logSpy = getLogSpy();

    mockRandoms([
      [1, 2, 3, 4, 5, 7], // 5개 일치 + 보너스 일치
    ]);
    mockQuestions(["1000", "1,2,3,4,5,6", "7"]);

    const app = new App();
    await app.run();

    expect(logSpy).toHaveBeenCalledWith(
      expect.stringContaining("5개 일치, 보너스 볼 일치 (30,000,000원) - 1개")
    );
  });

  test("6개 모두 일치 시 1등 당첨 결과를 정확히 계산한다.", async () => {
    const logSpy = getLogSpy();

    mockRandoms([
      [1, 2, 3, 4, 5, 6], // 6개 일치
    ]);
    mockQuestions(["1000", "1,2,3,4,5,6", "7"]);

    const app = new App();
    await app.run();

    expect(logSpy).toHaveBeenCalledWith(
      expect.stringContaining("6개 일치 (2,000,000,000원) - 1개")
    );
  });

  test("수익률을 소수점 첫째 자리까지 정확히 계산한다.", async () => {
    const logSpy = getLogSpy();

    mockRandoms([
      [1, 2, 3, 4, 5, 6], // 1등 1개
    ]);
    mockQuestions(["1000", "1,2,3,4,5,6", "7"]);

    const app = new App();
    await app.run();

    expect(logSpy).toHaveBeenCalledWith(
      expect.stringContaining("총 수익률은 200000000.0%입니다.")
    );
  });
});
