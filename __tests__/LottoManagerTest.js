import { LottoManager } from "../src/LottoManager.js";
import { MissionUtils } from "@woowacourse/mission-utils";

describe("LottoManager 클래스 테스트", () => {
  beforeEach(() => {
    jest.spyOn(MissionUtils.Console, "print").mockImplementation();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("구입금액이 1000원 미만이면 예외가 발생한다.", () => {
    expect(() => {
      new LottoManager(500);
    }).toThrow("[ERROR]");
  });

  test("구입금액이 1000원으로 나누어떨어지지 않으면 예외가 발생한다.", () => {
    expect(() => {
      new LottoManager(1500);
    }).toThrow("[ERROR]");
  });

  test("정상적인 구입금액으로 로또를 생성할 수 있다.", () => {
    const lottoManager = new LottoManager(3000);
    expect(lottoManager.getLottos().length).toBe(3);
  });

  test("구입한 로또 개수는 구입금액을 1000으로 나눈 값이다.", () => {
    const lottoManager = new LottoManager(5000);
    expect(lottoManager.getLottos().length).toBe(5);
  });
});

describe("당첨금 계산 테스트", () => {
  beforeEach(() => {
    jest.spyOn(MissionUtils.Console, "print").mockImplementation();
    jest.spyOn(MissionUtils.Random, "pickUniqueNumbersInRange").mockReturnValue([
      1, 2, 3, 4, 5, 6,
    ]);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("당첨이 없으면 상금이 0이다.", () => {
    const lottoManager = new LottoManager(1000);
    lottoManager.calculateWinningStatistics(
      [40, 41, 42, 43, 44, 45],
      39
    );
    expect(lottoManager.getPrizeAmount()).toBe(0);
  });

  test("6개 일치시 최고 상금을 받는다.", () => {
    const lottoManager = new LottoManager(1000);
    lottoManager.calculateWinningStatistics([1, 2, 3, 4, 5, 6], 7);
    expect(lottoManager.getPrizeAmount()).toBe(2000000000);
  });
});

describe("수익률 계산 테스트", () => {
  beforeEach(() => {
    jest.spyOn(MissionUtils.Console, "print").mockImplementation();
    jest.spyOn(MissionUtils.Random, "pickUniqueNumbersInRange").mockReturnValue([
      1, 2, 3, 4, 5, 6,
    ]);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("당첨이 없으면 수익률은 0이다.", () => {
    const lottoManager = new LottoManager(1000);
    lottoManager.calculateWinningStatistics(
      [40, 41, 42, 43, 44, 45],
      39
    );
    expect(lottoManager.getROI()).toBe(0);
  });

  test("6개 일치시 수익률을 계산한다.", () => {
    const lottoManager = new LottoManager(1000);
    lottoManager.calculateWinningStatistics([1, 2, 3, 4, 5, 6], 7);
    const roi = lottoManager.getROI();
    expect(roi).toBe(200000000);
  });
});
