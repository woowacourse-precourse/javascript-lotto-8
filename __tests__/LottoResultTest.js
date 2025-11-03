import LottoResult from "../src/domain/LottoResult.js";
import Lotto from "../src/domain/Lotto.js";
import { PRIZE } from "../src/constants/lotto.js";

describe("LottoResult 도메인 테스트", () => {
  const winningNumbers = [1,2,3,4,5,6];
  const bonusNumber = 7;

  test("1등부터 5등, 낙첨까지 정확히 계산", () => {
    const lottos = [
      new Lotto([1,2,3,4,5,6]), // 1등
      new Lotto([1,2,3,4,5,7]), // 2등
      new Lotto([1,2,3,4,5,10]), // 3등
      new Lotto([1,2,3,4,10,11]), // 4등
      new Lotto([1,2,3,10,11,12]), // 5등
      new Lotto([10,11,12,13,14,15]), // 낙첨
    ];

    const result = new LottoResult(lottos, winningNumbers, bonusNumber).getResult();

    expect(result.FIRST).toBe(1);
    expect(result.SECOND).toBe(1);
    expect(result.THIRD).toBe(1);
    expect(result.FOURTH).toBe(1);
    expect(result.FIFTH).toBe(1);
  });
});
