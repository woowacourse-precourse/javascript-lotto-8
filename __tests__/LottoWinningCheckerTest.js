// __tests__/LottoWinningCheckerTest.js
import { Console } from "@woowacourse/mission-utils";
import Lotto from "../src/Lotto.js";
import LottoWinningChecker from "../src/LottoWinningChecker.js";

describe("LottoWinningChecker", () => {
  beforeEach(() => {
    jest.restoreAllMocks();
  });

  test("각 등급 카운트와 수익률, 출력 형식이 올바르다", () => {
    // given
    const winning = [1, 2, 3, 4, 5, 6];
    const bonus = 7;
    const checker = new LottoWinningChecker(winning, bonus);

    // FIRST(6), SECOND(5+bonus), THIRD(5), FOURTH(4), FIFTH(3), NONE(2)
    const lottos = [
      new Lotto([1, 2, 3, 4, 5, 6]), // FIRST
      new Lotto([1, 2, 3, 4, 5, 7]), // SECOND
      new Lotto([1, 2, 3, 4, 5, 8]), // THIRD
      new Lotto([1, 2, 3, 4, 8, 9]), // FOURTH
      new Lotto([1, 2, 3, 8, 9, 10]), // FIFTH
      new Lotto([1, 2, 8, 9, 10, 11]), // NONE
    ];

    const printSpy = jest.spyOn(Console, "print").mockImplementation(() => {});

    // when
    checker.checkWinning(lottos);

    // then: 헤더
    expect(printSpy).toHaveBeenCalledWith("당첨 통계");
    expect(printSpy).toHaveBeenCalledWith("---");

    // 등급별 라인
    expect(printSpy).toHaveBeenCalledWith(
      expect.stringContaining("6개 일치 (2,000,000,000원) - 1개")
    );
    expect(printSpy).toHaveBeenCalledWith(
      expect.stringContaining("5개 일치, 보너스 볼 일치 (30,000,000원) - 1개")
    );
    expect(printSpy).toHaveBeenCalledWith(
      expect.stringContaining("5개 일치 (1,500,000원) - 1개")
    );
    expect(printSpy).toHaveBeenCalledWith(
      expect.stringContaining("4개 일치 (50,000원) - 1개")
    );
    expect(printSpy).toHaveBeenCalledWith(
      expect.stringContaining("3개 일치 (5,000원) - 1개")
    );

    // 수익률 검증
    const totalPrize =
      2_000_000_000 + 30_000_000 + 1_500_000 + 50_000 + 5_000 + 0;
    const totalSpent = 6 * 1000;
    const expectedYield = (totalPrize / totalSpent) * 100;

    expect(printSpy).toHaveBeenCalledWith(
      expect.stringContaining(`총 수익률은 ${expectedYield}%입니다.`)
    );
  });

  test("보너스가 당첨 번호와 중복되면 예외", () => {
    expect(() => new LottoWinningChecker([1, 2, 3, 4, 5, 6], 6)).toThrow(
      "[ERROR]"
    );
  });

  test("Lotto 이외의 객체가 오면 예외", () => {
    const checker = new LottoWinningChecker([1, 2, 3, 4, 5, 6], 7);
    expect(() =>
      checker.checkWinning([{ numbers: [1, 2, 3, 4, 5, 6] }])
    ).toThrow("[ERROR]");
  });
});
